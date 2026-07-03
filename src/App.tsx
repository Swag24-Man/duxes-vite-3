import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollReveal from './components/ScrollReveal';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Projects from './pages/Projects';
import AiTools from './pages/AiTools';
import Alumni from './pages/Alumni';
import Checkout from './pages/Checkout';
import Register from './pages/Register';
import CourseDetails from './pages/CourseDetails';
import ProjectDetails from './pages/ProjectDetails';

export default function App() {
  return (
    <>
      <div id="top" />
      <Navbar />
      <ScrollReveal />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:slug" element={<CourseDetails />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetails />} />
        <Route path="/ai-tools" element={<AiTools />} />
        <Route path="/alumni" element={<Alumni />} />
        <Route path="/checkout/:courseId" element={<Checkout />} />
        <Route path="/register" element={<Register />} />
      </Routes>
      <Footer />
    </>
  );
}
