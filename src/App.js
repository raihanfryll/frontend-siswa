import { BrowserRouter, Routes, Route } from "react-router-dom";
import DaftarSiswa from "./components/DaftarSiswa";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-purple-50 py-10 px-4">
        <Routes>
          <Route path="/" element={<DaftarSiswa />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;