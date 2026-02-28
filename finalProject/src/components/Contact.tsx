import '../styles/Contact.css'
function Contact(){
    return(
        <>
        <div className="contact">
            <h1>Contact Us</h1>
            <p>Have questions or need assistance? Reach out to us!</p>
            <b>Address</b>
            <p>123 Tech Street, Innovation City, IC 12345</p>
            <b>Email</b>
            <p>contact@rmtechnologies.com</p>
        </div>
        <div className="contact-form">
           Name: <input type="text" placeholder="enter your name" /><br></br>
            Email:<input type="email" placeholder="enter your email" /><br></br>
            Message<textarea placeholder="enter your message"></textarea><br></br>
            <button className="submitbutton">Submit</button>
        </div>
        </>
    )
}
export default Contact;