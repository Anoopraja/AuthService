import { QueryClient, QueryClientProvider, MutationCache } from '@tanstack/react-query';
import { Toaster, toast } from 'sonner';
const queryClient = new QueryClient({ mutationCache: new MutationCache({ onError: (e) => toast.error(e.response?.data?.message || e.message) }) });
export default ({ children }) => <QueryClientProvider client={queryClient}>{children}<Toaster richColors /></QueryClientProvider>;
