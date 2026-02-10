import '../css/drivers.css'
import Oscar from '../img/piastri.avif';
import Noris from '../img/Noris.avif';
import Kimi from '../img/Kimi.avif';
import George from '../img/rusel.avif';
import Charles from '../img/leclerc.avif';
import Lewis from '../img/hamilton.avif';
import Max from '../img/max.avif';
import Yuki from '../img/tsunoda.avif';
import Alexander from '../img/albon.avif';
import Carlos from '../img/sainz.avif';
import Liam from '../img/lawson.avif';
import Isack from '../img/hadjar.avif';
import Lance from '../img/stroll.avif';
import Alonso from '../img/alonso.avif';
import Nico from '../img/hulkenberg.avif';
import Gabriel from '../img/bortoleto.avif';
import Esteban from '../img/ocon.avif';
import Oliver from '../img/bearman.avif';
import Pierre from '../img/gasly.avif';
import Franco from '../img/colapinto.avif';

export default function Drivers(){

    return (
        <>
            <div className="content-drivers">
                <h1>DRIVERS</h1>

                <div className="drivers">

                    <div className="drivers-team1">
                        <div className="driver1">
                            <h3>Oscar Piastri</h3>
                            <img src={Oscar} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Lando Noris</h3>
                            <img src={Noris} alt="driver-photo" />
                        </div>
                    </div>

                    <div className="drivers-team2">
                        <div className="driver1">
                            <h3>George Russell</h3>
                            <img src={George} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Kimi Antonelli</h3>
                            <img src={Kimi} alt="driver-photo" />
                        </div>
                    </div>

                    <div className="drivers-team3">
                        <div className="driver1">
                            <h3>Charles Leclerc</h3>
                            <img src={Charles} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Lewis Hamilton</h3>
                            <img src={Lewis} alt="driver-photo" />
                        </div>
                    </div>

                    <div className="drivers-team4">
                        <div className="driver1">
                            <h3>Max Verstappen</h3>
                            <img src={Max} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Yuki Tsunoda</h3>
                            <img src={Yuki} alt="driver-photo" />
                        </div>
                    </div>

                    <div className="drivers-team5">
                        <div className="driver1">
                            <h3>Alexander Albon</h3>
                            <img src={Alexander} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Carlos Sainz</h3>
                            <img src={Carlos} alt="driver-photo" />
                        </div>
                    </div>

                    <div className="drivers-team6">
                        <div className="driver1">
                            <h3>Liam Lawson</h3>
                            <img src={Liam} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Isack Hadjar</h3>
                            <img src={Isack} alt="driver-photo" />
                        </div>

                    </div>

                    <div className="drivers-team7">
                        <div className="driver1">
                            <h3>Lance Stroll</h3>
                            <img src={Lance} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Fernando Alonso</h3>
                            <img src={Alonso} alt="driver-photo" />
                        </div>
                    </div>

                    <div className="drivers-team8">
                        <div className="driver1">
                            <h3>Nico Hulkenberg</h3>
                            <img src={Nico} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Gabriel Bortoleto</h3>
                            <img src={Gabriel} alt="driver-photo" />
                        </div>
                    </div>

                    <div className="drivers-team9">
                        <div className="driver1">
                            <h3>Esteban Ocon</h3>
                            <img src={Esteban} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Oliver Bearman</h3>
                            <img src={Oliver} alt="driver-photo" />
                        </div>
                    </div>

                    <div className="drivers-team10">
                        <div className="driver1">
                            <h3>Pierre Gasly</h3>
                            <img src={Pierre} alt="driver-photo" />
                        </div>
                        <div className="driver2">
                            <h3>Franco Colapinto</h3>
                            <img src={Franco} alt="driver-photo" />
                        </div>
                    </div>

                </div>

                <table border="2">
                    <tr>
                        <th>Position</th>
                        <th>Driver</th>
                        <th>Team</th>
                        <th>Points</th>
                    </tr>
                    <tr><td>1</td><td>Oscar Piastri</td><td>McLaren</td><td>346</td></tr>
                    <tr><td>2</td><td>Lando Norris</td><td>McLaren</td><td>332</td></tr>
                    <tr><td>3</td><td>Max Verstappen</td><td>Red Bull Racing</td><td>306</td></tr>
                    <tr><td>4</td><td>George Russell</td><td>Mercedes</td><td>252</td></tr>
                    <tr><td>5</td><td>Charles Leclerc</td><td>Ferrari</td><td>192</td></tr>
                    <tr><td>6</td><td>Lewis Hamilton</td><td>Ferrari</td><td>142</td></tr>
                    <tr><td>7</td><td>Kimi Antonelli</td><td>Mercedes</td><td>89</td></tr>
                    <tr><td>8</td><td>Alexander Albon</td><td>Williams</td><td>73</td></tr>
                    <tr><td>9</td><td>Nico Hülkenberg</td><td>Kick Sauber</td><td>41</td></tr>
                    <tr><td>10</td><td>Isack Hadjar</td><td>Racing Bulls</td><td>39</td></tr>
                    <tr><td>11</td><td>Carlos Sainz</td><td>Williams</td><td>38</td></tr>
                    <tr><td>12</td><td>Fernando Alonso</td><td>Aston Martin</td><td>37</td></tr>
                    <tr><td>13</td><td>Lance Stroll</td><td>Aston Martin</td><td>32</td></tr>
                    <tr><td>14</td><td>Liam Lawson</td><td>Racing Bulls</td><td>30</td></tr>
                    <tr><td>15</td><td>Esteban Ocon</td><td>Haas F1 Team</td><td>28</td></tr>
                    <tr><td>16</td><td>Yuki Tsunoda</td><td>Red Bull</td><td>28</td></tr>
                    <tr><td>17</td><td>Pierre Gasly</td><td>Alpine</td><td>20</td></tr>
                    <tr><td>18</td><td>Oliver Bearman</td><td>Haas F1 Team</td><td>20</td></tr>
                    <tr><td>19</td><td>Gabriel Bortoleto</td><td>Kick Sauber</td><td>18</td></tr>
                    <tr><td>20</td><td>Franco Colapinto</td><td>Alpine</td><td>0</td></tr>
                    <tr><td>21</td><td>Jack Doohan</td><td>Alpine</td><td>0</td></tr>
                </table>

            </div>
        
        </>
    );
}