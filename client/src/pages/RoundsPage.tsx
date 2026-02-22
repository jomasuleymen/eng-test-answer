import { useQueryClient } from '@tanstack/react-query';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import {
  getRoundsQueryKey,
  useCreateRound,
  useGetRounds,
} from '@/api/hooks';
import type { RoundDto } from '@/api/models';
import styles from './RoundsPage.module.scss';
import { DateUtils } from '@lib/date.utils';

function statusLabel(status: string): string {
  switch (status) {
    case 'cooldown':
      return 'Cooldown';
    case 'active':
      return 'Активен';
    case 'finished':
      return 'Завершен';
    default:
      return status;
  }
}

export function RoundsPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: rounds = [], isLoading } = useGetRounds({
    query: {
      refetchInterval: 3000,
    },
  });

  const createRound = useCreateRound({
    mutation: {
      onSuccess: (round) => {
        queryClient.invalidateQueries({ queryKey: getRoundsQueryKey() });
        navigate(`/rounds/${round.uuid}`);
      },
    },
  });

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Список РАУНДОВ</h1>
        <div className={styles.userInfo}>
          <span>{user?.login}</span>
          <button className={styles.logoutBtn} onClick={logout}>
            Выход
          </button>
        </div>
      </header>

      {user?.role === 'admin' && (
        <button
          className={styles.createBtn}
          onClick={() => createRound.mutate()}
          disabled={createRound.isPending}
        >
          {createRound.isPending ? 'Создание...' : 'Создать раунд'}
        </button>
      )}

      {isLoading && <p className={styles.loading}>Загрузка...</p>}

      <div className={styles.list}>
        {rounds.map((round: RoundDto) => (
          <Link to={`/rounds/${round.uuid}`} key={round.uuid} className={styles.card}>
            <div className={styles.roundId}>Round ID: {round.uuid}</div>
            <div className={styles.times}>
              <span>Start: {DateUtils.formatDate(round.start_datetime)}</span>
              <span>End: {DateUtils.formatDate(round.end_datetime)}</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.status}>Статус: {statusLabel(round.status)}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
