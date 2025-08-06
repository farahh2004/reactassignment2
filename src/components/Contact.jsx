// components/Contact.jsx
import './Contact.css';
import { FaStar } from 'react-icons/fa';

function Contact() {
  return (
    <section className="contact-section">
      <h2 className="contact-title">CONTACT COMPONENTS</h2>

      <div className="divider">
        <div className="line"></div>
        <FaStar className="star" />
        <div className="line"></div>
      </div>

      <form className="contact-form">
        <div className="form-group">
          <input type="text" required />
          <label>User Name</label>
        </div>
        <div className="form-group">
          <input type="number" required />
          <label>User Age</label>
        </div>
        <div className="form-group">
          <input type="email" required />
          <label>User Email</label>
        </div>
        <div className="form-group">
          <input type="password" required />
          <label>User Password</label>
        </div>

        <button type="submit" className="submit-btn">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;