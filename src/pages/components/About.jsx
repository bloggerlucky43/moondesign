import "./ui/about.css";
import { FaPenNib, FaUserTie } from "react-icons/fa6";
import { FaHtml5 } from "react-icons/fa";
import { PiSealCheckFill } from "react-icons/pi";
import { LuGraduationCap } from "react-icons/lu";
import TextType from "../Texttype";
const About = () => {
  return (
    <section className="about-section">
      <div className="about-left">
        <h2>About me</h2>
        <p>
          Hi, I'm Elizabeth also known as Moon! <br />
          <br />
        </p>
        <TextType
          text={[
            "I’m a UI/UX designer passionate about creating intuitive and engaging digital experiences. I’m always open to collaboration, eager to take on new challenges, and committed to continuous learning and growth. Currently open to work and excited to connect with teams where I can make an impact.",
          ]}
          textColors={["#000"]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          cursorCharacter="|"
        />

        <h3>Skills</h3>
        <div className="skills">
          <span className="pill">UX</span>
          <span className="pill">UI</span>
          <span className="pill">
            <FaUserTie /> Leadership
          </span>
          <span className="pill">
            <FaPenNib /> Writing
          </span>
          <span className="pill">
            <FaHtml5 /> Basic HTML,CSS
          </span>
        </div>
      </div>

      <div className="about-right">
        <div className="card">
          <h4>
            <LuGraduationCap /> Education
          </h4>
          <ul>
            <li>
              <strong>2023:</strong> Women in Defi (Writing)
            </li>
            <li>
              <strong>2024–2025:</strong> Kuagi Resources (UI/UX)
            </li>
            <li>
              <strong>2025:</strong> Digital Dreams Academy (UX - Advanced
              Prototyping)
            </li>
            <li>
              <strong>2025–Current:</strong> Springboard (
              <a href="#">UX Design School</a>)
            </li>
          </ul>
        </div>

        <div className="card">
          <h4>
            <PiSealCheckFill /> Experience
          </h4>
          <ul>
            <li>Content writing on X and other platforms</li>
            <li>
              Collaborated with team at Kuagi to make an educational platform
            </li>
            <li>
              Proved my UI/UX at my SIWES center in Digital Dreams Academy
            </li>
            <li>Passed basic summer of Bitcoin internship test</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
