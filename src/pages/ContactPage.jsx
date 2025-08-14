import React from 'react'
import Header from '../components/Header/Headers';
import Footer from "../components/Footer/Footers";
import './ContactPage.css'
const ContactPage = () => { 
    return(
      <div class="demo">

      <Header/>
  <div style={{ padding: '1rem' }} className="home-scroll-container">
     
    <h1 class="ll">Contact Us</h1>
    <p id="rr">We'd love to hear from you! Whether you have questions about admissions , programs, or campus life, our team is here to help.</p>
     <h2 id="mm">General Enquiries</h2>
    <p class="oo">
      Vivekanand College Main Campus
      <span>nagala park ,2130, E Ward, Tarabai Park, Kolhapur, Maharashtra 416003, India</span>
      Phone: +91 12345 67890
      <span>Email: <strong>info@vivekanandcollege.edu</strong></span>
      Office Hours: Monday – Friday, 9:00 AM – 5:00 PM IST
    </p>

    <h2 class="vv">Admissions Office</h2>
    <p id="kk">
     <span>For all admission-related queries regarding undergraduate or postgraduate programs:</span> 
      Phone: +91 9876543210
      <span>Email: <strong>admissions@vivekanandcollege.edu</strong></span>
    </p>

    <h2 class="pp">Student Support Services</h2>
    <p class="qq">
      For current student support,academic advising, Counseling Services or general assistance:      
      <span>Phone: +91 8765432109</span>
      Email: <strong>studentsupport@vivekanandcollege.edu</strong>
    </p>

    <h2 class="yy">Find Us on the Map</h2>
    <p class="ii"><a href="https://maps.app.goo.gl/q96nQdNvECXDngLk9" target="_blank">View on Google Maps</a></p>

    <h2 class="ss">Send Us a Message</h2>
    <form id="contactForm" className='form-container'>
      <input type="text"  name="name" placeholder="Your Name" required  />
      <input type="email" name="email" placeholder="Your Email" required />
      <input type="text" name="subject" placeholder="Subject" required />
      <textarea className='formfield' name="message" rows="3" placeholder="Your Message" required></textarea>
      <button className='cta-button' type="submit">Submit</button>
    </form>

  

  </div>
  <Footer/>
  </div>
)
}
export default ContactPage