// components/About.jsx
import './About.css'; // لو عندك ستايل
import { FaStar } from 'react-icons/fa';

function About() {
  return (
    <section className="about hero">
      <h2>ABOUT COMPONENT</h2>
      <div className="divider">
        <div className="line"></div>
        <FaStar className="star" />
        <div className="line"></div>
      </div>
      <div className="about-paragraphs">
        <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        <p>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
      </div>
    </section>
  );
}

export default About;
