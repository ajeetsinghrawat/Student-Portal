import { useState } from "react";
import OfflineSync from "./components/OfflineSync";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { LanguageProvider } from "./contexts/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Testimonies from "./pages/Testimonies";
import Donate from "./pages/Donate";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import EducatorDashboard from "./pages/EducatorDashboard";

function AppContent() {
  const location = useLocation();
  const isStudentDashboard = location.pathname === "/student-dashboard";
  const isEducatorDashboard = location.pathname === "/educator-dashboard";
  const isDashboard = isStudentDashboard || isEducatorDashboard;

  if (isDashboard) {
    return (
      <div className="min-h-screen">
        <OfflineSync />
        <ToastContainer position="bottom-right" />
        <Routes>
          <Route path="/student-dashboard" element={<StudentDashboard />} />
          <Route path="/educator-dashboard" element={<EducatorDashboard />} />
        </Routes>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-16">
        <OfflineSync />
        <ToastContainer position="bottom-right" />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/testimonies" element={<Testimonies />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}

export default App;
