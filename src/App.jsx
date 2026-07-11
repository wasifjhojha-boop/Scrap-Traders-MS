import { Routes, Route, Outlet } from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import CallButton from "./components/CallButton";
import ScrollTop from "./components/ScrollTop";
import BottomBar from "./components/BottomBar.jsx";
import TopBar from "./components/TopBar";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ContactPage from "./pages/ContactPage";

function Layout() {
  return (
    <>
      <TopBar />
      <Navbar />
      <Outlet />
      <Footer />
      <CallButton />
      <ScrollTop />
      <WhatsAppButton />
      <BottomBar />
    </>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>
      </Routes>
      <SpeedInsights />
    </>
  );
}

export default App;