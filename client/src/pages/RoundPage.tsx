import { useCallback, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useShallow } from 'zustand/react/shallow';
import { useAuth } from '@/hooks/useAuth';
import { useGetRound, useTap } from '@/api/hooks';
import { GooseDisplay } from '@/components/GooseDisplay';
import { Countdown } from '@/components/Countdown';
import { RoundResults } from '@/components/RoundResults';
import { RoundPhase, useRoundUiStore } from '@/stores/round-ui.store';
import styles from './RoundPage.module.scss';

export function RoundPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const {
    phase,
    remaining,
    score,
    tapped,
    reset: resetRoundUi,
    syncServerScore,
    applyTapScore,
    tick: tickRound,
    triggerTapFeedback,
  } = useRoundUiStore(
    useShallow((state) => ({
      phase: state.phase,
      remaining: state.remaining,
      score: state.score,
      tapped: state.tapped,
      reset: state.reset,
      syncServerScore: state.syncServerScore,
      applyTapScore: state.applyTapScore,
      tick: state.tick,
      triggerTapFeedback: state.triggerTapFeedback,
    })),
  );
  const previousPhaseRef = useRef<RoundPhase | null>(null);

  const { data, refetch } = useGetRound(id ?? '', {
    query: {
      enabled: !!id,
    },
  });

  const round = data?.round;

  useEffect(() => {
    resetRoundUi();
    previousPhaseRef.current = null;
    return resetRoundUi;
  }, [id, resetRoundUi]);

  useEffect(() => {
    if (data?.score) {
      syncServerScore(data.score.score);
    }
  }, [data?.score, syncServerScore]);

  useEffect(() => {
    if (!round) return;

    const tick = () => {
      const newPhase = tickRound(round);

      if (previousPhaseRef.current !== 'finished' && newPhase === 'finished') {
        void refetch();
      }

      previousPhaseRef.current = newPhase;
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [round, refetch, tickRound]);

  const tapMutation = useTap({
    mutation: {
      onSuccess: (result) => {
        applyTapScore(result.score);
      },
    },
  });

  const handleTap = useCallback(() => {
    if (phase !== 'active' || !id) return;

    triggerTapFeedback();
    tapMutation.mutate({ data: { uuid: id } });
  }, [id, phase, tapMutation, triggerTapFeedback]);

  if (!round) {
    return <div className={styles.container}>Загрузка...</div>;
  }

  const phaseLabel =
    phase === 'cooldown'
      ? 'Cooldown'
      : phase === 'active'
        ? 'Раунд активен!'
        : 'Раунд завершен';

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <Link to="/rounds" className={styles.backLink}>
          Раунды
        </Link>
        <span className={styles.phaseTitle}>{phaseLabel}</span>
        <span className={styles.userName}>{user?.login}</span>
      </header>

      <div className={styles.gooseArea}>
        <GooseDisplay phase={phase} tapped={tapped} onTap={handleTap} />
      </div>

      {phase === 'cooldown' && (
        <div className={styles.info}>
          <Countdown label="до начала раунда" seconds={remaining} />
        </div>
      )}

      {phase === 'active' && (
        <div className={styles.info}>
          <Countdown label="До конца осталось" seconds={remaining} />
          <div className={styles.score}>Мои очки - {score}</div>
        </div>
      )}

      {phase === 'finished' && data && (
        <RoundResults
          totalScore={data.totalScore ?? 0}
          bestPlayer={data.bestPlayer ?? null}
          currentUserScore={data.currentUserScore ?? score}
        />
      )}
    </div>
  );
}
