import { Link } from "react-router-dom";
import "../styles/Navbar.css"
import logo from "../Images/rmlogo.png";
function Navbar(){
    return(
        <>
        <nav className="navbar">
           <Link to="/home"><img src={logo} alt="RM Technologies Logo" /></Link>
            <Link to="/home">Home</Link>
            <Link to="/Service">Service</Link>
            <Link to="/Contact">Contact</Link>
            </nav>
        </>
    )
}
export default Navbar;