const ANALYTICS_STORAGE_KEY = 'tejo_analytics';
const SESSION_KEY = 'tejo_session_id';

interface AnalyticsState {
  sessionId: string;
  conversationId: string;
  timestamp: number;
  messagesByConversation: Record<string, number>;
  totalLikes: number;
}

interface AnalyticsStorage {
  state: AnalyticsState;
  lastSentHash: string;
}

let pollingInterval: ReturnType<typeof setInterval> | null = null;

const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem(SESSION_KEY, sessionId);
  }
  return sessionId;
};

// Compute hash of the actual data fields that matter
const computeHash = (data: { sessionId: string; conversationId: string; messagesByConversation: Record<string, number>; totalLikes: number }): string => {
  // Sort object keys for consistent hashing
  const sortedMsgs = Object.keys(data.messagesByConversation).sort().reduce((acc, key) => {
    acc[key] = data.messagesByConversation[key];
    return acc;
  }, {} as Record<string, number>);
  
  const hashInput = `${data.sessionId}|${data.conversationId}|${JSON.stringify(sortedMsgs)}|${data.totalLikes}`;
  
  // Simple string hash
  let hash = 0;
  for (let i = 0; i < hashInput.length; i++) {
    const char = hashInput.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(36);
};

export const getAnalyticsStorage = (): AnalyticsStorage => {
  try {
    const stored = localStorage.getItem(ANALYTICS_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('[Analytics] Error reading storage:', e);
  }
  
  const defaultState: AnalyticsState = {
    sessionId: getSessionId(),
    conversationId: '',
    timestamp: Date.now(),
    messagesByConversation: {},
    totalLikes: 0
  };
  
  return {
    state: defaultState,
    lastSentHash: ''
  };
};

const saveAnalyticsStorage = (storage: AnalyticsStorage): void => {
  try {
    localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(storage));
  } catch (e) {
    console.error('[Analytics] Error saving storage:', e);
  }
};

export const updateAnalytics = (updates: Partial<AnalyticsState>): void => {
  const storage = getAnalyticsStorage();
  
  // Compute hash BEFORE applying updates
  const oldHash = computeHash({
    sessionId: storage.state.sessionId,
    conversationId: storage.state.conversationId,
    messagesByConversation: storage.state.messagesByConversation,
    totalLikes: storage.state.totalLikes
  });
  
  // Apply updates
  storage.state = {
    ...storage.state,
    ...updates,
    sessionId: getSessionId(),
    timestamp: Date.now()
  };
  
  // Compute hash AFTER applying updates
  const newHash = computeHash({
    sessionId: storage.state.sessionId,
    conversationId: storage.state.conversationId,
    messagesByConversation: storage.state.messagesByConversation,
    totalLikes: storage.state.totalLikes
  });
  
  const dataChanged = oldHash !== newHash;
  
  // If data changed, clear lastSentHash to force beacon send
  if (dataChanged) {
    storage.lastSentHash = '';
  }
  
  saveAnalyticsStorage(storage);
  
  console.log('[Analytics] State updated:', { 
    dataChanged, 
    oldHash,
    newHash,
    likes: storage.state.totalLikes 
  });
  
  // If data changed, send beacon immediately
  if (dataChanged) {
    sendAnalyticsBeacon();
  }
};

const sendAnalyticsBeacon = (): void => {
  const storage = getAnalyticsStorage();
  const { state, lastSentHash } = storage;
  
  // Skip if no conversation ID yet
  if (!state.conversationId) {
    console.log('[Analytics] Skipped (no conversation)');
    return;
  }
  
  const currentHash = computeHash({
    sessionId: state.sessionId,
    conversationId: state.conversationId,
    messagesByConversation: state.messagesByConversation,
    totalLikes: state.totalLikes
  });
  
  // Skip if hash unchanged
  if (currentHash === lastSentHash) {
    console.log('[Analytics] Skipped (no changes)');
    return;
  }
  
  const payload = {
    sid: state.sessionId,
    cid: state.conversationId,
    ts: state.timestamp,
    msgs: state.messagesByConversation,
    likes: state.totalLikes,
    hash: currentHash
  };
  
  const API_URL = 'https://nriroots-production.up.railway.app/api/morel/analytics';
  
  console.log('[Analytics] Sending beacon:', payload);
  
  if (navigator.sendBeacon) {
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const success = navigator.sendBeacon(API_URL, blob);
    
    if (success) {
      storage.lastSentHash = currentHash;
      saveAnalyticsStorage(storage);
      console.log('[Analytics] Beacon sent successfully');
    } else {
      console.log('[Analytics] Beacon failed, will retry');
    }
  } else {
    // Fallback to fetch
    fetch(API_URL, {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (res.ok) {
          storage.lastSentHash = currentHash;
          saveAnalyticsStorage(storage);
          console.log('[Analytics] Fetch sent successfully');
        }
      })
      .catch(e => console.error('[Analytics] Fetch error:', e));
  }
};

export const startAnalyticsPolling = (): void => {
  if (pollingInterval) {
    console.log('[Analytics] Polling already running');
    return;
  }
  
  console.log('[Analytics] Starting polling (3s interval)');
  pollingInterval = setInterval(sendAnalyticsBeacon, 3000);
  
  // Also send immediately on start
  sendAnalyticsBeacon();
};

export const stopAnalyticsPolling = (): void => {
  if (pollingInterval) {
    clearInterval(pollingInterval);
    pollingInterval = null;
    console.log('[Analytics] Polling stopped');
  }
  
  // Send final beacon before stopping
  sendAnalyticsBeacon();
};

// Helper to calculate total likes from conversations
export const calculateTotalLikes = (conversations: Array<{ messages: Array<{ liked?: boolean }> }>): number => {
  return conversations.reduce((total, conv) => {
    return total + conv.messages.filter(m => m.liked).length;
  }, 0);
};

// Helper to calculate messages by conversation
export const calculateMessagesByConversation = (
  conversations: Array<{ id: string; messages: Array<unknown> }>
): Record<string, number> => {
  return conversations.reduce((acc, conv) => {
    acc[conv.id] = conv.messages.length;
    return acc;
  }, {} as Record<string, number>);
};
