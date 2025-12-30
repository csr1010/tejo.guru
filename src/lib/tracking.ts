const STORAGE_KEY = 'moral_guru_tracking';

interface TrackingState {
  visitorId: string;
  chatButtonClicked: boolean;
  chatButtonHovered: boolean;
}

const generateVisitorId = (): string => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  // Fallback for older browsers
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
      // Ensure visitorId exists
      if (!state.visitorId) {
        state.visitorId = generateVisitorId();
        setTrackingState(state);
      }
      return state;
    }
  } catch (e) {
    console.error('Error reading tracking state:', e);
  }
  const newState = { 
    visitorId: generateVisitorId(), 
    chatButtonClicked: false, 
    chatButtonHovered: false 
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

const sendTrackingEvent = (visitorId: string, type: string): void => {
  const url = `/api/measure/?id=${visitorId}&type=${type}`;
  
  // sendBeacon is designed for analytics - survives page navigation
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url);
    return;
  }
  
  // Fallback: fetch with keepalive keeps request alive during navigation
  fetch(url, { 
    method: 'POST',
    keepalive: true 
  }).catch(e => console.error('Error tracking:', e));
};

export const trackPageView = (page: 'homepage' | 'chatpage'): void => {
  const state = getTrackingState();
  sendTrackingEvent(state.visitorId, page);
};

export const trackChatButtonClick = (): void => {
  const state = getTrackingState();
  if (state.chatButtonClicked) return;
  
  state.chatButtonClicked = true;
  setTrackingState(state);
  sendTrackingEvent(state.visitorId, 'click');
};

export const trackChatButtonHover = (): void => {
  const state = getTrackingState();
  if (state.chatButtonHovered) return;
  
  state.chatButtonHovered = true;
  setTrackingState(state);
  sendTrackingEvent(state.visitorId, 'hover');
};
