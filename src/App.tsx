import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import EcranHome from "./pages/EcranHome";

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<EcranHome />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </BrowserRouter>
);

export default App;
