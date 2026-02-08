import "./internships.css";
import cert1 from "../../assets/certificates/1.jpg";
import cert2 from "../../assets/certificates/2.jpg";

const Internships = () => {
  return (
    <section className="internships" id="internships">
      <h2 className="section-title">Internships</h2>

      <div className="internship-container">

        {/* MERN Internship */}
        <div className="internship-card">
          <div className="internship-header">
            <h3>Full Stack Developer Intern</h3>
            {/* <span className="badge">MERN</span> */}
          </div>

          <p className="company">WebStack Academy (WSA)</p>
          <p className="duration">Feb 2024 – Apr 2024 · Remote</p>

          <ul className="points">
            <li>Built REST APIs using Node.js & Express</li>
            <li>Developed responsive UI with React</li>
            <li>Worked with MongoDB for CRUD operations</li>
            <li>Implemented authentication & role-based access</li>
          </ul>

          <a href={cert1} target="_blank" rel="noreferrer" className="view-btn">
            View Certificate
          </a>
        </div>

        {/* C-DAC Internship */}
        <div className="internship-card">
          <div className="internship-header">
            <h3>Cybersecurity Intern</h3>
            {/* <span className="badge gov">Govt</span> */}
          </div>

          <p className="company">
            C-DAC · Cyber Gyan Project
          </p>
          <p className="duration">Aug 2023 – Oct 2023 · Remote</p>

          <ul className="points">
            <li>Learned cybersecurity fundamentals</li>
            <li>Hands-on exposure to threat analysis</li>
            <li>Understanding of common attack vectors</li>
            <li>Awareness of secure coding practices</li>

          </ul>

          <a href={cert2} target="_blank" rel="noreferrer" className="view-btn">
            View Certificate
          </a>
        </div>

      </div>
    </section>
  );
};

export default Internships;
