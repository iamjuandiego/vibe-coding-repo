import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ServicesPage from "./pages/ServicesPage";
import PortfolioPage from "./pages/PortfolioPage";
import BrandProjectPage from "./pages/BrandProjectPage";
import CaravanPage from "./pages/CaravanPage";
import CvPage from "./pages/CvPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPage from "./pages/PrivacyPage";
import LegalPage from "./pages/LegalPage";
import CollaborationsPage from "./pages/CollaborationsPage";

export default function App(): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/servicios" element={<ServicesPage />} />
      <Route path="/colaboremos" element={<CollaborationsPage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/portfolio/:slug" element={<BrandProjectPage />} />
      <Route path="/caravana" element={<CaravanPage />} />
      <Route path="/cv" element={<CvPage />} />
      <Route path="/contacto" element={<ContactPage />} />
      <Route path="/privacidad" element={<PrivacyPage />} />
      <Route path="/aviso-legal" element={<LegalPage />} />
      <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
