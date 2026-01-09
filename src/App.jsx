import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navebar from "./components/Navebar";
import Footer from "./components/Footer";

import Home from "./pages/Home";       // ✅ CORRECT
import Company from "./components/Company";
import Services from "./components/Services";
import Contact from "./pages/Contact"; // ✅ CORRECT
import Blog from "./pages/Blog"

function App() {
  return (
    <BrowserRouter>
      <Navebar />

      <Routes>
        {/* HOME → ALL COMPONENTS */}
        <Route path="/" element={<Home />} />

        {/* SINGLE PAGES */}
        <Route path="/company" element={<Company />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/Blog" element={<Blog />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
