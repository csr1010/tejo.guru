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

export const trackChatButtonClick = async (): Promise<void> => {
  const state = getTrackingState();
  if (state.chatButtonClicked) return;
  
  state.chatButtonClicked = true;
  setTrackingState(state);
  
  try {
    await fetch(`/api/measure/?id=${state.visitorId}&type=click`, { method: 'GET' });
  } catch (e) {
    console.error('Error tracking click:', e);
  }
};

export const trackChatButtonHover = async (): Promise<void> => {
  const state = getTrackingState();
  if (state.chatButtonHovered) return;
  
  state.chatButtonHovered = true;
  setTrackingState(state);
  
  try {
    await fetch(`/api/measure/?id=${state.visitorId}&type=hover`, { method: 'GET' });
  } catch (e) {
    console.error('Error tracking hover:', e);
  }
};
