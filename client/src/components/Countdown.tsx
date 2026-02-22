import styles from './Countdown.module.scss';

interface CountdownProps {
  label: string;
  seconds: number;
}

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function Countdown({ label, seconds }: CountdownProps) {
  return (
    <div className={styles.countdown}>
      <span className={styles.label}>{label}</span>
      <span className={styles.time}>{formatTime(seconds)}</span>
    </div>
  );
}
