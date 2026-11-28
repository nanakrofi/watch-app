import { Routes, Route } from "react-router";
import { WatchList } from "./WatchList";

function App() {
  return (
    <Routes>
      <Route index element={<WatchList />} />
    </Routes>
  );
}

export default App;
