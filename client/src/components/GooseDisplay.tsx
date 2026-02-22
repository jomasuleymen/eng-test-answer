import styles from './GooseDisplay.module.scss';

interface GooseDisplayProps {
  phase: 'cooldown' | 'active' | 'finished';
  tapped: boolean;
  onTap: () => void;
}

export function GooseDisplay({ phase, tapped, onTap }: GooseDisplayProps) {
  const isClickable = phase === 'active';

  return (
    <div
      className={`${styles.goose} ${isClickable ? styles.clickable : ''} ${tapped ? styles.tapped : ''}`}
      onClick={isClickable ? onTap : undefined}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={
        isClickable
          ? (e) => {
              if (e.key === ' ' || e.key === 'Enter') onTap();
            }
          : undefined
      }
    >
      <GooseSvg phase={phase} tapped={tapped} />
    </div>
  );
}

function GooseSvg({ phase, tapped }: { phase: string; tapped: boolean }) {
  const bodyColor =
    phase === 'cooldown' ? '#666' : tapped ? '#ff6' : '#8f8';
  const eyeColor = phase === 'cooldown' ? '#444' : '#222';
  const beakColor = phase === 'cooldown' ? '#964' : '#f80';

  return (
    <svg viewBox="0 0 200 220" width="200" height="220" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="100" cy="150" rx="65" ry="55" fill={bodyColor} />
      {/* Neck */}
      <ellipse cx="100" cy="90" rx="25" ry="40" fill={bodyColor} />
      {/* Head */}
      <circle cx="100" cy="55" r="28" fill={bodyColor} />
      {/* Eyes */}
      <circle cx="89" cy="48" r="5" fill={eyeColor} />
      <circle cx="111" cy="48" r="5" fill={eyeColor} />
      {/* Beak */}
      <ellipse cx="100" cy="64" rx="12" ry="6" fill={beakColor} />
      {/* Feet */}
      <ellipse cx="78" cy="205" rx="15" ry="6" fill={beakColor} />
      <ellipse cx="122" cy="205" rx="15" ry="6" fill={beakColor} />
      {/* Wings */}
      <ellipse cx="45" cy="140" rx="18" ry="35" fill={bodyColor} opacity="0.8" transform="rotate(-15 45 140)" />
      <ellipse cx="155" cy="140" rx="18" ry="35" fill={bodyColor} opacity="0.8" transform="rotate(15 155 140)" />
      {/* Mutation spots (G-42) */}
      {phase !== 'cooldown' && (
        <>
          <circle cx="80" cy="135" r="6" fill="#0f0" opacity="0.5" />
          <circle cx="120" cy="145" r="4" fill="#0f0" opacity="0.5" />
          <circle cx="95" cy="160" r="5" fill="#0f0" opacity="0.4" />
        </>
      )}
    </svg>
  );
}
