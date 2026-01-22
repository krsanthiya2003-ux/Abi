//latest/src/App.jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import JobProvider from "./pages/JobProvider";
import JobSeeker from "./pages/JobSeeker";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/provider" element={<JobProvider />} />
        <Route path="/seeker" element={<JobSeeker />} />
      </Routes>
    </BrowserRouter>
  );
}
