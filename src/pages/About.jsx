import '../css/about.css'
import Lineup from '../img/F1-2025-drivers-lineup.png';
import Start from '../img/start.jpg';



export default function About(){

    return (
        <>
        <div className="content-abt">
            <h2>ABOUT</h2>
            <img src={Lineup} alt="photo" className='photo1'/>
            <p>
                <span>Formula 1</span> is the most prestigious motorsport competition in the world, where speed, technology, and strategy come together at the highest level. The greatest teams and best drivers compete on legendary circuits across the globe, fighting for the World Championship title. Each race is a mix of adrenaline, precision, and innovation, where every second matters.
            </p>
            <p>
                <span>On this website</span>, you’ll find up-to-date information about teams, drivers, results, standings, and spectacular moments from every Grand Prix. Formula 1 is not just a sport — it’s a showcase of the limits of human and technological performance.
            </p>
            <img src={Start} alt="photo" className='photo2'/>
        </div>

        </>
    );
}