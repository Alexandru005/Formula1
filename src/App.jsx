import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Teams from './pages/Teams';
import Drivers from './pages/Drivers';
import About from './pages/About';
import Account from './pages/Account';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';

export default function App() {
  
  return (
    <BrowserRouter>

      <Navbar/>

      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/drivers" element={<Drivers />} />
        <Route path="/about" element={<About />} />
        <Route path="/account" element={<Account />} />

      </Routes>

      <Footer/>
    </BrowserRouter>
  );
}