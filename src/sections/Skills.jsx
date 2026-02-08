import "./skills.css";

import javaIcon from "../assets/icons/java.png";
import cIcon from "../assets/icons/c.png";
import cppIcon from "../assets/icons/cpp.png";
import sqlIcon from "../assets/icons/sql.png";
import htmlIcon from "../assets/icons/html.png";
import cssIcon from "../assets/icons/css.png";
import mongodbIcon from "../assets/icons/mongodb.png";
import jsIcon from "../assets/icons/javascript.png";
import reactIcon from "../assets/icons/react.png";
import gitIcon from "../assets/icons/git.png";
import postmanIcon from "../assets/icons/postman.png";
import sentryIcon from "../assets/icons/sentry.png";
import ethIcon from "../assets/icons/ethereum.png";
import metamaskIcon from "../assets/icons/metamask.png";

const skills = [
  { name: "Java", icon: javaIcon },
  { name: "C", icon: cIcon },
  { name: "C++", icon: cppIcon },
  { name: "SQL", icon: sqlIcon },
  { name: "PL/SQL", icon: "📊" }, // emoji ok
  { name: "HTML", icon: htmlIcon },
  { name: "CSS", icon: cssIcon },
  { name: "MongoDB", icon: mongodbIcon },
  { name: "JavaScript", icon: jsIcon },
  { name: "React", icon: reactIcon },
  { name: "Git", icon: gitIcon },
  { name: "Postman", icon: postmanIcon },
  { name: "Sentry", icon: sentryIcon },
  { name: "Ethereum", icon: ethIcon },
  { name: "MetaMask", icon: metamaskIcon },
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-card">
        <h2>Skills</h2>

        <div className="skills-slider">
          <div className="skills-track">
            {[...skills, ...skills].map((skill, index) => (
              <div className="skill-box" key={index}>
                
                {/* 🔥 ICON RENDER FIX */}
                {typeof skill.icon === "string" && skill.icon.startsWith("http") ? (
                  <img src={skill.icon} alt={skill.name} />
                ) : typeof skill.icon === "string" && skill.icon.length <= 3 ? (
                  <span className="emoji">{skill.icon}</span>
                ) : (
                  <img src={skill.icon} alt={skill.name} />
                )}

                <p>{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
