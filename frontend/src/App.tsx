import { Routes, Route } from "react-router";
import { SpyDashboard } from "./components/SpyDashboard";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
function App() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route index element={<SpyDashboard />} />
      </Routes>
    </QueryClientProvider>
  );
}

export default App;
