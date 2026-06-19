import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ExhibitTourPage } from "@/pages/ExhibitTourPage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ExhibitTourPage />} />
      </Routes>
    </Router>
  );
}
