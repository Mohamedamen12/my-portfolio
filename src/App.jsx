import { useState } from "react";
import "./App.css";
import me from "./assets/me.jpg";

export default function App() {
  const [dark, setDark] = useState(true);

  return (
    <div className={dark ? "container dark" : "container light"}>

      {/* Toggle Button */}
      <button className="toggle" onClick={() => setDark(!dark)}>
        {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>

      {/* Profile */}
      <div className="profile">
        <img src={me} alt="profile" className="avatar" />
        <h1 className="title">Mohamed Amen Shady</h1>
        <p className="subtitle">Front-End Developer (React)</p>
      </div>

      {/* About */}
      <div className="card">
        <h2>About Me</h2>
        <p>
          I am a high school student born in 2008,
          passionate about web development and React.
        </p>
      </div>

      {/* Education */}
      <div className="card">
        <h2>Education</h2>
        <p>
          Pioneers International School for Computers.
          Learned Java, MySQL, HTML, CSS, JavaScript and React.
        </p>
      </div>

      {/* Skills */}
      <div className="card">
        <h2>Skills</h2>

        <div className="skill">
          <p>HTML</p>
          <div className="bar"><div style={{ width: "90%" }}></div></div>
        </div>

        <div className="skill">
          <p>CSS</p>
          <div className="bar"><div style={{ width: "85%" }}></div></div>
        </div>

        <div className="skill">
          <p>JavaScript</p>
          <div className="bar"><div style={{ width: "75%" }}></div></div>
        </div>

        <div className="skill">
          <p>React</p>
          <div className="bar"><div style={{ width: "70%" }}></div></div>
        </div>

      </div>

      {/* Contact */}
      <div className="card">
        <h2>Contact</h2>

        <div className="links">

          <a href="https://instagram.com/yourusername" target="_blank">
            Instagram
          </a>

          <a href="https://wa.me/201234567890" target="_blank">
            WhatsApp
          </a>

          <a href="mailto:youremail@gmail.com">
            Gmail
          </a>

        </div>
      </div>

    </div>
  );
}