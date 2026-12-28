import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SolarSystemsPage } from './pages/SolarSystemsPage';
import { WaterSolutionsPage } from './pages/WaterSolutionsPage';
import { EngineeringConsultancyPage } from './pages/EngineeringConsultancyPage';
import { InstallationSupportPage } from './pages/InstallationSupportPage';
import { WhoWeServePage } from './pages/WhoWeServePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/*" element={<AdminPage />} />
      </Routes>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#16201B]">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/solar-systems" element={<SolarSystemsPage />} />
          <Route path="/water-solutions" element={<WaterSolutionsPage />} />
          <Route path="/engineering-consultancy" element={<EngineeringConsultancyPage />} />
          <Route path="/installation-support" element={<InstallationSupportPage />} />
          <Route path="/who-we-serve" element={<WhoWeServePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <SiteDataProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </SiteDataProvider>
  );
}

export default App;
