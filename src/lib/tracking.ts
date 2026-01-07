const STORAGE_KEY = 'tejo_tracking';

interface TrackingState {
  visitorId: string;
  sentEvents: string[]; // Array of event types already sent
}

const generateVisitorId = (): string => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

const getTrackingState = (): TrackingState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const state = JSON.parse(stored);
      if (!state.visitorId) {
        state.visitorId = generateVisitorId();
      }
      if (!state.sentEvents) {
        state.sentEvents = [];
        // Migrate old format
        if (state.chatButtonClicked) state.sentEvents.push('click');
        if (state.chatButtonHovered) state.sentEvents.push('hover');
      }
      setTrackingState(state);
      return state;
    }
  } catch (e) {
    console.error('Error reading tracking state:', e);
  }
  const newState: TrackingState = { 
    visitorId: generateVisitorId(), 
    sentEvents: []
  };
  setTrackingState(newState);
  return newState;
};

const setTrackingState = (state: TrackingState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Error saving tracking state:', e);
  }
};

const markEventSent = (type: string): void => {
  const state = getTrackingState();
  if (!state.sentEvents.includes(type)) {
    state.sentEvents.push(type);
    setTrackingState(state);
    console.log(`[Tracking] Marked as sent: ${type}`);
  }
};

const sendTrackingEvent = (type: string): void => {
  const state = getTrackingState();
  
  // Dedupe: skip if already sent
  if (state.sentEvents.includes(type)) {
    console.log(`[Tracking] Skipped (already sent): ${type}`);
    return;
  }
  
  const domain = window.location.hostname;
  const payload = {
    id: state.visitorId,
    type: type,
    domain: domain
  };
  
  console.log(`[Tracking] Sending via sendBeacon: ${type}`, { visitorId: state.visitorId, domain, payload });
  
  const API_URL = 'https://nriroots-production.up.railway.app/api/measure';
  
  if (navigator.sendBeacon) {
    // Use Blob with content-type to ensure server receives JSON
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    const success = navigator.sendBeacon(API_URL, blob);
    console.log(`[Tracking] sendBeacon result: ${success ? 'queued' : 'failed'}`);
    if (success) {
      markEventSent(type);
      console.log(`[Tracking] Success: ${type} - marked as sent`);
    } else {
      console.log(`[Tracking] Failed: ${type} - will retry next time`);
    }
  } else {
    console.log(`[Tracking] sendBeacon not available, falling back to fetch`);
    fetch(API_URL, {
      method: 'POST',
      keepalive: true,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
      .then((res) => {
        console.log(`[Tracking] Response status: ${res.status} ${res.statusText}`);
        if (res.ok) {
          markEventSent(type);
          console.log(`[Tracking] Success: ${type} - marked as sent`);
        } else {
          console.log(`[Tracking] Failed (status ${res.status}): ${type} - will retry next time`);
        }
      })
      .catch(e => {
        console.error(`[Tracking] Network error for ${type}:`, e);
      });
  }
};

export const trackPageView = (page: 'homepage' | 'chatpage' | 'flashpage'): void => {
  sendTrackingEvent(page);
};

export const trackChatButtonClick = (): void => {
  sendTrackingEvent('click');
};

export const trackChatButtonHover = (): void => {
  sendTrackingEvent('hover');
};