import { Link } from 'react-router-dom';
import '../styles/home.css'
function Home(){
    return(
        <>
        <body className='body'>
        <div className="home-container">
            <h1>Welcome to RM Technologies</h1>
            <p>Your trusted partner in technology solutions.</p>
           <Link to="/service"><button className="startbutton">Get Started</button></Link>
            
        </div>
        </body>
        </>
    )
}
export default Home;