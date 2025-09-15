import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TasksPage } from "./pages/tasks";

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TasksPage />
    </QueryClientProvider>
  );
}

export default App;
