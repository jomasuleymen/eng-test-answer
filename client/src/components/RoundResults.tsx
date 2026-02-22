import styles from './RoundResults.module.scss';

interface RoundResultsProps {
  totalScore: number;
  bestPlayer: { username: string; score: number } | null;
  currentUserScore: number;
}

export function RoundResults({ totalScore, bestPlayer, currentUserScore }: RoundResultsProps) {
  return (
    <div className={styles.results}>
      <div className={styles.row}>
        <span>Всего</span>
        <span className={styles.value}>{totalScore}</span>
      </div>
      {bestPlayer && (
        <div className={styles.row}>
          <span>Победитель - {bestPlayer.username}</span>
          <span className={styles.value}>{bestPlayer.score}</span>
        </div>
      )}
      <div className={styles.row}>
        <span>Мои очки</span>
        <span className={styles.value}>{currentUserScore}</span>
      </div>
    </div>
  );
}
