import '../css/footer.css';
import instagram from '../img/instagram.png';
import facebook from '../img/facebook.png';
import tiktok from '../img/tiktok.png';

export default function Footer(){

    return (
        <>
            <div className="footer">
                <h3>Copyright &copy; {new Date().getFullYear()} Formula1</h3>
                <ul>
                    <li>
                        <a href="https://www.instagram.com/f1/" target="_blank">
                            <img src={instagram} alt="insta" />
                            <p>Instagram</p>
                        </a>
                    </li>
                    <li>
                        <a href="https://www.tiktok.com/@f1" target="_blank">
                            <img src={tiktok} alt="tiktok" />
                            <p>Tiktok</p>
                        </a>
                    </li>
                    <li>
                        <a href="http://facebook.com/Formula1/" target="_blank">
                            <img src={facebook} alt="facebook" />
                            <p>Facebook</p>
                        </a>
                    </li>
                </ul>
            </div>
        </>
    );
}