import { useState } from "react";
import "./certifications.css";

import cert1 from "./certificates/1.jpg";
import cert2 from "./certificates/2.jpg";
import cert3 from "./certificates/3.jpg";
import cert4 from "./certificates/4.jpg";
import cert5 from "./certificates/5.jpg";
import cert6 from "./certificates/6.jpg";
import cert7 from "./certificates/7.jpg";
import cert8 from "./certificates/8.jpg";
import cert9 from "./certificates/9.jpg";
import cert10 from "./certificates/10.jpg";
import cert11 from "./certificates/11.jpg";
import cert12 from "./certificates/12.jpg";
import cert13 from "./certificates/13.jpg";
import cert14 from "./certificates/14.jpg";
import cert15 from "./certificates/15.jpg";
import cert16 from "./certificates/16.jpg";
import cert17 from "./certificates/17.jpg";
import cert18 from "./certificates/18.jpg";


const certificates = [
  { title: "JAVA for Beginners", image: cert1 },
  { title: "C++ OOPs & Templates", image: cert2 },
  { title: "Cloud Computing", image: cert3 },
  { title: "Cascading Style Sheets", image: cert4 },
  { title: "Agile Scrum", image: cert5 },
  { title: "Career Essentials in Software Development", image: cert6 },
  { title: "Data Structures and Algorithms", image: cert7 },
  { title: "DBMS – I", image: cert8 },
  { title: "DBMS – II", image: cert9 },
  { title: "Email Writing Skills", image: cert10 },
  { title: "Introduction to Industry 4.0 and Inudtrial Internet of Things", image: cert11 },
  { title: "NoSQL Databases", image: cert12 },
  { title: "Introduction to Internet of Things", image: cert13 },
  { title: "Programming using JAVA", image: cert14 },
  { title: "Software Engineering & Agile Development", image: cert15 },
  { title: "Time Management", image: cert16 },
  { title: "High Impact Presentations", image: cert17},
   { title: "JAVA Foundation", image: cert18 },
];

export default function Certifications() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? certificates.length - 1 : c - 1));

  const next = () =>
    setCurrent((c) => (c + 1) % certificates.length);

  return (
    <section className="certifications" id="certifications">
      <h2 className="section-title">Certifications</h2>

      <div className="carousel-3d">
        {certificates.map((cert, index) => {
          let position = index - current;

          if (position < -2) position += certificates.length;
          if (position > 2) position -= certificates.length;

          return (
            <div key={index} className={`card pos-${position}`}>
              <img src={cert.image} alt={cert.title} />
              <h3>{cert.title}</h3>
            </div>
          );
        })}
      </div>

      <div className="carousel-controls">
        <button onClick={prev}>‹ Previous</button>
        <button onClick={next}>Next ›</button>
      </div>
    </section>
  );
}
