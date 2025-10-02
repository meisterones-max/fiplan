import { FaFacebook, FaInstagram } from "react-icons/fa";
import styles from "./layout/Footer.module.css";


function Footer(){

return (
    <footer>
        <p className={styles.copy_right}>
            <span>React Blog &copy; 2023</span>
        </p>
        <ul className={styles.social_list}>
            <li><FaFacebook /></li>
            <li><FaInstagram /></li>
        </ul>
    </footer>
)

}
export default Footer;