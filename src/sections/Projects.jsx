import { useState } from "react";
export default function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">

        {/* PROJECT 1 */}
        <div className="project-card">
          <h3>GeoFit Wear – Smart Delivery Application</h3>

          <p className="tech">
            MongoDB • Express.js • React.js • Node.js
          </p>

          <ul>
            <li>Real-time customer & driver location tracking</li>
            <li>Live chat for delivery coordination</li>
            <li>Secure online payment integration</li>
          </ul>

          <div className="project-links">
            {/* <a
              href="https://your-live-demo-video-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a> */}

            <a
              href="https://github.com/balavj-927/SMART-DELIVERY-APPLICATION"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* PROJECT 2 */}
        <div className="project-card">
          <h3>Travel Bucket List Manager</h3>

          <p className="tech">
            Java • JSP • Servlets • MySQL
          </p>

          <ul>
            <li>Create & manage travel destinations</li>
            <li>CRUD operations with database</li>
            <li>Responsive and interactive UI</li>
          </ul>

          <div className="project-links">
            {/* <a
              href="https://your-demo-video-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a> */}

            <a
              href="https://github.com/balavj-927/Travel-Bucket-List-Manager"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* PROJECT 3 */}
        <div className="project-card">
          <h3>DecentralSafe Hub</h3>

          <p className="tech">
            React • Ethereum • IPFS • Solidity
          </p>

          <ul>
            <li>Decentralized file storage using IPFS</li>
            <li>Smart contract based access control</li>
            <li>MetaMask authentication</li>
          </ul>

          <div className="project-links">
            {/* <a
              href="https://your-demo-video-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a> */}

            <a
              href="https://github.com/balavj-927/Decentralized-File-Storage"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
        {/* PROJECT 4 */}
        <div className="project-card">
          <h3>SympFindX – Ocular Disease Detection</h3>

          <p className="tech">
            Python • TensorFlow • Flask • MERN
          </p>

          <ul>
            <li>
              Automated ocular disease detection using MobileNetV2 CNN with
              <b> 97.31% accuracy</b> across six disease classes
            </li>
            <li>
              Ensemble Random Forest with TF-IDF for symptom-based multi-disease
              text analysis
            </li>
            <li>
              Flask REST API enabling <b>sub-3-second</b> real-time predictions
            </li>
          </ul>

          <div className="project-links">
            {/* <a
              href="https://your-demo-video-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a> */}

            <a
              href="https://github.com/balavj-927/SympFindX-1-main"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
        {/* PROJECT 5 */}
        <div className="project-card">
          <h3>CareerCrest Portal – Full-Stack Job Portal</h3>

          <p className="tech">
            MongoDB • Express.js • React.js • Node.js
          </p>

          <ul>
            <li>
              Engineered a dynamic job-seeker workflow enabling fast job searches,
              applications, and resume uploads
            </li>
            <li>
              Built a multi-functional dashboard supporting job postings,
              application tracking, and candidate insights
            </li>
            <li>
              Integrated Sentry monitoring and deployed a scalable,
              production-ready application on <b>Vercel</b>
            </li>
          </ul>

          <div className="project-links">
            {/* <a
              href="https://your-live-demo-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a> */}

            <a
              href="https://github.com/balavj-927/JOB-PORTAL-PROJECT"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
        {/* PROJECT 6 */}
        <div className="project-card">
          <h3>Multiplayer Game Hub</h3>

          <p className="tech">
            React.js • JavaScript • CSS 
          </p>

          <ul>
            <li>Interactive game hub with Tic Tac Toe, Memory Game, and Quiz Master</li>
            <li>Turn-based gameplay, score tracking, and real-time state updates</li>
            <li>Modern neon-themed UI with smooth animations and responsive design</li>
          </ul>

          <div className="project-links">
            {/* <a
              href="https://your-live-demo-video-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Demo
            </a> */}

            <a
              href="https://github.com/balavj-927/MultiPlayer-Game-Hub"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>


      </div>
    </section>
  );
}
