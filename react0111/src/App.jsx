import { Routes, Route } from "react-router-dom";
import Main from "./layout/Main";
import Fooldal from "./pages/Fooldal";
import Felhasz from "./pages/Felhasz";
import Termekek from "./pages/Termekek";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Main />}>
        <Route index element={<Fooldal />} />
        <Route path="felhasznalok" element={<Felhasz />} />
        <Route path="termekek" element={<Termekek />} />
      </Route>
    </Routes>
  );
}

export default App;
