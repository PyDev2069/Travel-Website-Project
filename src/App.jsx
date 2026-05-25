import { Routes, Route } from "react-router-dom";

// Pages — we'll build these one by one in the coming stages.
// They are imported here now so the routing skeleton is complete
// and you can add each page file as we go without touching App.jsx again.
import Home from "./pages/Home";
import About from "./pages/About";
import Places from "./pages/Places";
import PlaceDetail from "./pages/PlaceDetail";
import Blogs from "./pages/Blogs";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import AdminUpload from "./pages/AdminUpload";

function App() {
  return (
    <Routes>
      {/* ─── Public pages ─────────────────────────────────── */}
      <Route path="/"         element={<Home />} />
      <Route path="/about"    element={<About />} />

      {/* Places index + individual region catalogue */}
      <Route path="/places"            element={<Places />} />
      <Route path="/places/:region"    element={<PlaceDetail />} />
      {/* :region will be "india", "europe", or "africa"      */}

      <Route path="/blogs"    element={<Blogs />} />
      <Route path="/contact"  element={<Contact />} />

      {/* ─── Admin pages ──────────────────────────────────── */}
      <Route path="/admin"           element={<AdminLogin />} />
      <Route path="/admin/upload"    element={<AdminUpload />} />
    </Routes>
  );
}

export default App;
