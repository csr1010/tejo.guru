const STORAGE_KEY = 'moral_guru_tracking';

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
  
  const url = `/api/measure/?id=${state.visitorId}&type=${type}`;
  console.log(`[Tracking] Sending: ${type}`, { visitorId: state.visitorId, url });
  
  if (navigator.sendBeacon) {
    const success = navigator.sendBeacon(url);
    console.log(`[Tracking] sendBeacon result: ${success ? 'queued' : 'failed'}`);
    if (success) {
      markEventSent(type);
    }
    return;
  }
  
  console.log(`[Tracking] Falling back to fetch with keepalive`);
  fetch(url, { 
    method: 'POST',
    keepalive: true 
  })
    .then((res) => {
      if (res.ok) {
        markEventSent(type);
        console.log(`[Tracking] Fetch success: ${type}`);
      } else {
        console.log(`[Tracking] Fetch failed (status ${res.status}): ${type}`);
      }
    })
    .catch(e => console.error('[Tracking] Fetch error:', e));
};

export const trackPageView = (page: 'homepage' | 'chatpage'): void => {
  sendTrackingEvent(page);
};

export const trackChatButtonClick = (): void => {
  sendTrackingEvent('click');
};

export const trackChatButtonHover = (): void => {
  sendTrackingEvent('hover');
};
