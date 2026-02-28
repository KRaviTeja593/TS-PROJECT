import logo from "../Images/soft.jfif"
import logo1 from "../Images/it.jfif"
import logo2 from "../Images/ns.jfif"
import  '../styles/Service.css'
function Service(){
    return(
        <>
        <center><h1>Our Services</h1></center>
        <div className="service1">
            <h1>Software Development</h1>
            <img src={logo} alt="RM Technologies Logo" />
            <p>Design, development, testing, and maintenance of web, mobile, and enterprise applications.</p>
            <ul>
                <li>Web Development</li>
        <li>Mobile App Development</li>
        <li>UI/UX Design</li>
            </ul>
        </div>
        <div className="service2">
            <h2>IT Consulting & System Integration</h2>
            <img src={logo1} alt="it"/>
            <p>Technology consulting, architecture design, cloud integration, and optimization of existing systems.</p>
            <ul>
                <li>Experienced Professionals</li>
                <li>Innovative Solutions</li>
                <li>Customer-Centric Approach</li>
                <li>Proven Track Record</li>
            </ul>
        </div>
        <div className="service3">
            <h2>Support & Maintenance Services</h2>
            <img src={logo2} alt="image" />
            <p>Ongoing technical support, performance monitoring, security updates, and system enhancements.</p>
            <ul>
                <li>Technology Strategy & Planning</li>
                <li>Cloud Migration & Consulting</li>
                <li>Software Selection & Evaluation</li>
            </ul>
        </div>
        </>
    )
}
export default Service;