import "./ui/heading.css";
import { FaXTwitter, FaLinkedinIn, FaEnvelope } from "react-icons/fa6";
import TextType from "../Texttype.jsx";
const Heading = () => {
  return (
    <section className="hero">
      <div data-aos="fade-up" className="hero-left">
        <h3>MADAMEDON ELIZABETH</h3>
        <h1>UI/UX DESIGNER</h1>

        <TextType
          text={[
            "I’m a UI/UX designer who loves learning and making great connects!",
            "I’m excited to collaborate, take on new challenges, and continue growing as a designer",
          ]}
          className="hero-left-p"
          textColors={["#000"]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          cursorCharacter="|"
        />

        <div className="hero-buttons">
          <button className="get-in-touch">Get in Touch →</button>
          <div className="icons">
            <a
              href="https://x.com/OMA_TSOLA?t=txLfcjHX7Zi_mkvUbSOiAw&s=09"
              target="_blank"
              rel="noopener noreferrer">
              <FaXTwitter />
            </a>
            <a
              href="https://www.linkedin.com/in/elizabeth-madamedon-0234a726a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer">
              <FaLinkedinIn />
            </a>
            <a href="mailto:madamedonelizabeth@gmail.com?subject=Hello%20There&body=I%20would%20like%20to%20contact%20you.">
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>

      <div data-aos="fade-down" className="hero-right">
        <div className="circle-decor">
          <div className="circle top-left" />
          <div className="circle top-right" />
          <div className="circle bottom-left" />
          <div className="circle bottom-right" />

          <div className="profile-ring">
            <img src="/moon.png" alt="Profile" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Heading;
