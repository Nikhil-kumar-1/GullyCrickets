import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Header from './components/Header/Header';
import Tournaments from './components/Tournament/Tournament';
import TournamentDetail from './components/Tournament/TournamentDetail';
import RegisterTeam from './components/Register/RegisterTeam';
import News from './components/News/News';
import Footer from './components/Footer/Footer';
import Team from './components/Team/Team';
import Testimonial from './components/Testimonial/Testimonial';
import GetInTouch from './components/GetInTouch/GetInTouch';
import Leaderboard from './components/Leaderboard/Leaderboard';
import About from './components/About/About';
import Contact from "./components/Contact/Contact"
import OrganizerDashboard from './components/Organizer/OrganizerDashboard';
import PageNotFound from './components/PageNotFound/PageNotFound';
import AuthPage from './components/Signup/AuthPage';

const App = () => {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <>
              <Header />
              <Tournaments />
              <News />
              <Testimonial />
              <GetInTouch />
            </>
          } />
          
          <Route path="/tournaments/:id" element={<TournamentDetail />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/login" element={<AuthPage />} />
      
          <Route path="/news" element={<News />} />
          <Route path="/teams" element={<Team />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/testimonials" element={<Testimonial />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register-team/:tournamentId" element={<RegisterTeam />} />
          <Route path="/organizer-dashboard" element={<OrganizerDashboard />} />

          {/* Error Handling */}
          <Route path="/404" element={<PageNotFound />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>
        
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
