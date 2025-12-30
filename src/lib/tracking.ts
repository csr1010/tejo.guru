const STORAGE_KEY = 'moral_guru_tracking';

interface TrackingState {
  chatButtonClicked: boolean;
  chatButtonHovered: boolean;
}

const getTrackingState = (): TrackingState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Error reading tracking state:', e);
  }
  return { chatButtonClicked: false, chatButtonHovered: false };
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
    await fetch('/api/measure/?type=click', { method: 'GET' });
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
    await fetch('/api/measure/?type=hover', { method: 'GET' });
  } catch (e) {
    console.error('Error tracking hover:', e);
  }
};
