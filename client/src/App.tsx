import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from '@/router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			retry: 1,
			refetchOnWindowFocus: false,
		},
	},
});

export function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<BrowserRouter>
				<AppRouter />
			</BrowserRouter>
		</QueryClientProvider>
	);
}
