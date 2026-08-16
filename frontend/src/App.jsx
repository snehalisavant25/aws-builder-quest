import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Challenges from "./pages/Challenges";
import Events from "./pages/Events";
import Projects from "./pages/Projects";
import Leaderboard from "./pages/Leaderboard";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/challenges" element={<Challenges />} />

        <Route path="/events" element={<Events />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/leaderboard" element={<Leaderboard />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;