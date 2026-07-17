import { Route, Routes } from "react-router";
import Layout from "./components/Layout.jsx";
import About from "./pages/About.jsx";
import BookService from "./pages/BookService.jsx";
import Contact from "./pages/Contact.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Packages from "./pages/Packages.jsx";
import Services from "./pages/Services.jsx";
import TrackBooking from "./pages/TrackBooking.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/book-service" element={<BookService />} />
        <Route path="/track-booking" element={<TrackBooking />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
