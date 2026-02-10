import '../css/teams.css';
import team1 from '../img/mclaren.avif';
import team2 from '../img/mercedes.avif';
import team3 from '../img/ferrari.avif';
import team4 from '../img/redbull.avif';
import team5 from '../img/williams.avif';
import team6 from '../img/racingbulls.avif';
import team7 from '../img/aston.avif';
import team8 from '../img/kicksauber.avif';
import team9 from '../img/haas.avif';
import team10 from '../img/alpine.avif';

export default function Teams(){

    return (
        <>
            <div className="content-team">
                <h1 className="title">TEAMS</h1>

                <div className="teams">

                    <div className="team1" >
                        <h3 className="team-name">Mclaren</h3>
                        <img src={team1} alt="car" className="car-img" />
                        <p>678 Points</p>
                    </div>

                    <div className="team2" >
                        <h3 className="team-name">Mercedes</h3>
                        <img src={team2} alt="car" className="car-img" />
                        <p>341 Points</p>

                    </div>

                    <div className="team3" >
                        <h3 className="team-name">Ferrari</h3>
                        <img src={team3} alt="car" className="car-img" />
                        <p>334Points</p>

                    </div>

                    <div className="team4" >
                        <h3 className="team-name">Red Bull Racing</h3>
                        <img src={team4} alt="car" className="car-img" />
                        <p>331 Points</p>

                    </div>

                    <div className="team5" >
                        <h3 className="team-name">Williams</h3>
                        <img src={team5} alt="car" className="car-img" />
                        <p>111 Points</p>

                    </div>

                    <div className="team6" >
                        <h3 className="team-name">Racing Bulls</h3>
                        <img src={team6} alt="car" className="car-img" />
                        <p>72 Points</p>

                    </div>

                    <div className="team7" >
                        <h3 className="team-name">Aston Martin</h3>
                        <img src={team7} alt="car" className="car-img" />
                        <p>69 Points</p>

                    </div>

                    <div className="team8" >
                        <h3 className="team-name">Kick Sauber</h3>
                        <img src={team8} alt="car" className="car-img" />
                        <p>59 Points</p>

                    </div>

                    <div className="team9" >
                        <h3 className="team-name">Haas F1 Team</h3>
                        <img src={team9} alt="car" className="car-img" />
                        <p>48 Points</p>

                    </div>

                    <div className="team10" >
                        <h3 className="team-name">Alpine</h3>
                        <img src={team10} alt="car" className="car-img" />
                        <p>20 Points</p>

                    </div>
                </div>

                <table border="2">
                    <tr>
                        <th>Position</th>
                        <th>Team</th>
                        <th>Points</th>
                    </tr>
                    <tr>
                        <td>1</td>
                        <td>Mclaren</td>
                        <td>678</td>
                    </tr>
                    <tr>
                        <td>2</td>
                        <td>Mercedes</td>
                        <td>341</td>
                    </tr>
                    <tr>
                        <td>3</td>
                        <td>Ferrari</td>
                        <td>334</td>
                    </tr>
                    <tr>
                        <td>4</td>
                        <td>Red Bull Racing</td>
                        <td>331</td>
                    </tr>
                    <tr>
                        <td>5</td>
                        <td>Williams</td>
                        <td>111</td>
                    </tr>
                    <tr>
                        <td>6</td>
                        <td>Racing Bulls</td>
                        <td>72</td>
                    </tr>
                    <tr>
                        <td>7</td>
                        <td>Aston Martin</td>
                        <td>69</td>
                    </tr>
                    <tr>
                        <td>8</td>
                        <td>Kick Sauber</td>
                        <td>59</td>
                    </tr>
                    <tr>
                        <td>9</td>
                        <td>Haas F1 Team</td>
                        <td>48</td>
                    </tr>
                    <tr>
                        <td>10</td>
                        <td>Alpine</td>
                        <td>20</td>
                    </tr>
                </table>
            </div>
            
        </>
    );
}