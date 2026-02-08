import { useState } from "react";
import "./achievements.css";

import naukri from "./images/naukri.png";
import coding from "./images/coding.jpg";
import paper from "./images/paper.jpg";
import expo from "./images/expo.jpg";
import cp from "./images/cp.jpg";
import carrom from "./images/carrom.jpg";
import iei from "./images/iei.png";

const data = [
  {
    title: "Naukri Young Turks Merit",
    desc: "Merit certification with 97.32% score (Sep 2025)",
    image: naukri,
    type: "achievement",
  },
  {
    title: "National Coding Challenge",
    desc: "Top 10 at SRM University (2024)",
    image: coding,
    type: "achievement",
  },
  {
    title: "Paper Presentation – TECHUTSAV+24",
    desc: "Quantum Computing research paper (2024)",
    image: paper,
    type: "achievement",
  },
  {
    title: "Project Expo Finalist",
    desc: "Krishnecs2k24 – Sri Krishna College (2024)",
    image: expo,
    type: "achievement",
  },
  {
    title: "Competitive Programming",
    desc: "400+ LeetCode | 2200+ Skillrack | 200+ HackerRank",
    image: cp,
    type: "achievement",
  },
  {
    title: "State-Level Carrom Player",
    desc: "Represented Tirunelveli District",
    image: carrom,
    type: "leadership",
  },
  {
    title: "Institution of Engineers – India",
    desc: "Active Student Chapter Member",
    image: iei,
    type: "leadership",
  },
];

export default function Achievements() {
  const [active, setActive] = useState("achievement");
  const [selected, setSelected] = useState(null);

  return (

    <section className="achievements" id="achievements">
      <h2 className="section-title">Achievements & Leadership</h2>

      {/* TABS */}
      <div className="tabs">
        <button
          className={active === "achievement" ? "active" : ""}
          onClick={() => setActive("achievement")}
        >
          Achievements
        </button>
        <button
          className={active === "leadership" ? "active" : ""}
          onClick={() => setActive("leadership")}
        >
          Leadership
        </button>
      </div>

      {/* GRID */}
     <div className={`achievement-grid ${active === "leadership" ? "center-grid" : ""}`}>

      
  {data
    .filter(item => item.type === active)
    .map((item, i) => (
      <div key={i} className="achievement-card">
        <img src={item.image} alt={item.title} />

        <div className="achievement-content">
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </div>
      </div>
      
    ))}
</div>


      {/* MODAL
      {selected && (
        <div className="achievement-modal" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <img src={selected.image} alt="" />
            <h2>{selected.title}</h2>
            <p>{selected.desc}</p>
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )} */}
    </section>
  );
}
