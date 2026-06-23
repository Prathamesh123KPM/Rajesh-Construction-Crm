import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { Header } from "./components/common/Header";
import { Footer } from "./components/common/Footer";
import { Home } from "./pages/Home";
import { ProjectDetails } from "./pages/ProjectDetails";
import { CRM } from "./pages/CRM";
import { ScrollToTop } from "./components/common/ScrollToTop";
import { CRMProvider } from "./context/CRMContext";

function AppContent() {
  const location = useLocation();
  const isCRMRoute = location.pathname.startsWith('/crm') || location.pathname.startsWith('/todays-work');

  if (isCRMRoute) {
    return (
      <main className="min-h-screen bg-slate-50 flex flex-col">
        <Routes>
          <Route path="/crm" element={<CRM />} />
          <Route path="/todays-work" element={<CRM initialTab="todays-work" />} />
        </Routes>
      </main>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-light">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:id" element={<ProjectDetails />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CRMProvider>
      <Router>
        <ScrollToTop />
        <AppContent />
      </Router>
    </CRMProvider>
  );
}

