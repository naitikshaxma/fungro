import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { Header } from './features/navigation/header';
import { Footer } from './features/navigation/footer';
import { GatewayPage } from './pages/gateway-page';
import { CompanyPage } from './pages/company-page';
import { TeenPage } from './pages/teen-page';

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          {/* Gateway entry page is full-screen without standard headers */}
          <Route path="/" element={<GatewayPage />} />
          
          {/* Company page wrapped in header/footer */}
          <Route
            path="/company"
            element={
              <>
                <Header />
                <CompanyPage />
                <Footer />
              </>
            }
          />
          
          {/* Teen page wrapped in header/footer */}
          <Route
            path="/teen"
            element={
              <>
                <Header />
                <TeenPage />
                <Footer />
              </>
            }
          />

          {/* Redirect all unmatched routes to Gateway page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </HelmetProvider>
  );
};

export default App;
