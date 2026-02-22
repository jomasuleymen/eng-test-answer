import { create } from 'zustand';

export type RoundPhase = 'cooldown' | 'active' | 'finished';

interface RoundTiming {
  start_datetime: string;
  end_datetime: string;
}

interface RoundUiState {
  phase: RoundPhase;
  remaining: number;
  score: number;
  tapped: boolean;
  reset: () => void;
  syncServerScore: (score: number) => void;
  applyTapScore: (score: number) => void;
  tick: (round: RoundTiming) => RoundPhase;
  triggerTapFeedback: () => void;
}

const TAP_FEEDBACK_MS = 150;

let tapFeedbackTimeout: ReturnType<typeof setTimeout> | null = null;

function getRoundPhase(round: RoundTiming): RoundPhase {
  const now = Date.now();
  const start = new Date(round.start_datetime).getTime();
  const end = new Date(round.end_datetime).getTime();

  if (now < start) return 'cooldown';
  if (now <= end) return 'active';
  return 'finished';
}

function getRemainingSeconds(round: RoundTiming, phase: RoundPhase): number {
  const now = Date.now();

  if (phase === 'cooldown') {
    return Math.max(0, Math.ceil((new Date(round.start_datetime).getTime() - now) / 1000));
  }

  if (phase === 'active') {
    return Math.max(0, Math.ceil((new Date(round.end_datetime).getTime() - now) / 1000));
  }

  return 0;
}

function clearTapFeedbackTimer() {
  if (tapFeedbackTimeout) {
    clearTimeout(tapFeedbackTimeout);
    tapFeedbackTimeout = null;
  }
}

const initialRoundUiState = {
  phase: 'cooldown' as RoundPhase,
  remaining: 0,
  score: 0,
  tapped: false,
};

export const useRoundUiStore = create<RoundUiState>((set) => ({
  ...initialRoundUiState,
  reset: () => {
    clearTapFeedbackTimer();
    set(initialRoundUiState);
  },
  syncServerScore: (score) => {
    set({ score });
  },
  applyTapScore: (score) => {
    set((state) => ({ score: Math.max(state.score, score) }));
  },
  tick: (round) => {
    const phase = getRoundPhase(round);
    const remaining = getRemainingSeconds(round, phase);
    set({ phase, remaining });
    return phase;
  },
  triggerTapFeedback: () => {
    clearTapFeedbackTimer();
    set({ tapped: true });

    tapFeedbackTimeout = setTimeout(() => {
      set({ tapped: false });
      tapFeedbackTimeout = null;
    }, TAP_FEEDBACK_MS);
  },
}));
