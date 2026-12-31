import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Events from './pages/Events';
import Achievements from './pages/Achievements';
import Contact from './pages/Contact';
// Portal login is handled by the external Google Apps Script deployment.
// import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Signup from './pages/Signup';
import BareHandTechniques from './pages/BareHandTechniques';
import StickFencing from './pages/StickFencing';
import WeaponryTraining from './pages/WeaponryTraining';
import CoachProfile from './pages/CoachProfile';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import TrainingPrograms from './pages/TrainingPrograms';
import ProgramDetail from './pages/ProgramDetail';

import ScrollToTop from './components/ScrollToTop';
import IntroVideo from './components/IntroVideo';
import MobileNavbar from './components/MobileNavbar';
import LoadingScreen from './components/LoadingScreen';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <IntroVideo />
      <LoadingScreen />
      <div className="min-h-screen relative">
        <div className="hidden md:block">
          <Navbar />
        </div>
        <div className="block md:hidden">
          <MobileNavbar />
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:courseType" element={<CourseDetail />} />
          <Route path="/training-programs/:courseType" element={<TrainingPrograms />} />
          <Route path="/training-programs/:courseType/:programId" element={<ProgramDetail />} />
          {/* <Route path="/login" element={<Login />} /> */}
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bare-hand-techniques" element={<BareHandTechniques />} />
          <Route path="/stick-fencing" element={<StickFencing />} />
          <Route path="/weaponry-training" element={<WeaponryTraining />} />
          <Route path="/coach/:id" element={<CoachProfile />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
