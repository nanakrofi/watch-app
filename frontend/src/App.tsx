import { Routes, Route } from "react-router";
import { SpyDashboard } from "./components/SpyDashboard";

function App() {
  return (
    <Routes>
      <Route index element={<SpyDashboard />} />
    </Routes>
  );
}

export default App;
