import profile from "../assets/profile.jpeg";
import { useEffect, useState } from "react";

export default function Hero() {
  const words = [
    "Java Developer",
    "Full Stack Enthusiast",
    "Computer Science Student",
  ];

  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];
    const speed = isDeleting ? 60 : 100;

    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 1000);
      }

      if (isDeleting && text === "") {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex]);

  return (
   <section className="hero" id="home">

      <div className="hero-left">
        <h1>
          Balaji <span>V</span>
        </h1>

        <h3 className="typing">
          {text}
          <span className="cursor">|</span>
        </h3>

        <p>
          Passionate about building clean, responsive and user-friendly
          web applications using modern technologies.
        </p>

        <div className="hero-buttons">
  <a href="/resume.pdf" download className="primary">
    Download Resume
  </a>
</div>

      </div>

      <div className="hero-right">
        <img src={profile} alt="Balaji" />
      </div>
    </section>
  );
}

