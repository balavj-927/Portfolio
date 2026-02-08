import "./education.css";
import { useEffect } from "react";

function Education() {

  useEffect(() => {
    const card = document.querySelector(".tilt-card img");
    if (!card) return;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = -(y - rect.height / 2) / 20;
      const rotateY = (x - rect.width / 2) / 20;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    };

    const resetTilt = () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", resetTilt);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", resetTilt);
    };
  }, []);

  return (
    <section className="education" id="education">
      <h2 className="section-title">Education</h2>

      <div className="education-container">
        
        {/* LEFT SIDE - IMAGE */}
        <div className="education-left tilt-card">
          <img src="/education.jpg" alt="Education" />
        </div>

        {/* RIGHT SIDE - DETAILS */}
        <div className="education-right">
          
          <div className="edu-card">
            <span className="year">2022 – 2026</span>
            <h3>B.E Computer Science Engineering</h3>
            <p>National Engineering College</p>
            <p className="marks">CGPA : 8.4</p>
          </div>

          <div className="edu-card">
            <span className="year">2021 – 2022</span>
            <h3>Higher Secondary (HSC)</h3>
            <p>Rose Mary Matriculation Higher Secondary School</p>
            <p className="marks">Percentage : 91.6</p>
          </div>

          <div className="edu-card">
            <span className="year">2019 – 2020</span>
            <h3>Secondary School (SSLC)</h3>
            <p>Rose Mary Matriculation Higher Secondary School</p>
            <p className="marks">Percentage : 84.2</p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Education;
