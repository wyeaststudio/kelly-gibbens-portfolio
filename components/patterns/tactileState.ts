export type LatencyMode = 'instant' | 'delayed' | 'error';
export type ActionStatus = 'idle' | 'pending' | 'success' | 'error';

export type TactileState = {
  mode: LatencyMode;
  status: ActionStatus;
};

export type TactileEvent =
  | { type: 'select-mode'; mode: LatencyMode }
  | { type: 'start' }
  | { type: 'finish' };

export const initialTactileState: TactileState = {
  mode: 'instant',
  status: 'idle',
};

export function tactileReducer(state: TactileState, event: TactileEvent): TactileState {
  switch (event.type) {
    case 'select-mode':
      return state.status === 'pending' ? state : { ...state, mode: event.mode };
    case 'start':
      if (state.status === 'pending') return state;
      return {
        ...state,
        status: state.mode === 'delayed' ? 'pending' : state.mode === 'error' ? 'error' : 'success',
      };
    case 'finish':
      return state.status === 'pending' ? { ...state, status: 'success' } : state;
  }
}
