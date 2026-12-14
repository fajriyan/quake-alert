import { Route, Routes, useLocation } from "react-router-dom";
import NotFound from "./pages/NotFound";
import ThemeContext from "./lib/ThemeContext";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import PageTransition from "./components/PageTransition";
import Home from "./pages/Home/Home";
import Feel from "./pages/Feel/Feel";
import Latest from "./pages/Latest/Latest";
import About from "./pages/About/About";
import Navbar from "./components/Navbar";
import InstallPrompt from "./components/InstallPrompt";

function App() {
  const theme = useState("light");
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <ThemeContext.Provider value={theme}>
      <Navbar />
      <InstallPrompt />
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/tentang-website" element={<About />} />
            <Route path="/gempa-dirasakan" element={<Feel />} />
            <Route path="/gempa-terkini" element={<Latest />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </ThemeContext.Provider>
  );
}

export default App;
