import '../css/navbar.css';
import { Link } from 'react-router-dom';
import HomeImg from '../img/F1-logo.png';

export default function Navbar() {
    return (
        <nav>
            <Link to="/"><img src={HomeImg} alt="home-logo" /></Link>
            <ul>
                <li><Link to="/teams">Teams</Link></li>
                <li><Link to="/drivers">Drivers</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/account">Account</Link></li>
            </ul>
        </nav>
    );
}
