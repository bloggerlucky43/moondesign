// src/components/Projects.jsx
import "./ui/project.css";
import p1 from "../../assets/p1.jpg";
import p2 from "../../assets/p2.jpg";
import p3 from "../../assets/p3.jpg";

export default function Projects() {
  return (
    <section className="projects">
      <h2 className="projects-title">Projects</h2>

      <div className="projects-container">
        <div className="project-card">
          <img src={p1} alt="Project 1" />
          <div className="card-text">
            <h4>How it works?</h4>
            <ol>
              <li>
                <strong>Stake SEI to Commit</strong> - Lock a small amount...
              </li>
              <li>
                <strong>Add Your Own Daily Task</strong> - Choose your goal...
              </li>
              <li>
                <strong>Complete & Upload Proof</strong> - Screenshot or hash...
              </li>
              <li>
                <strong>Stay Consistent, Earn Rewards</strong> - The longer
                you...
              </li>
            </ol>
          </div>
        </div>

        <div className="project-card">
          <img src={p2} alt="Project 2" />
        </div>

        <div className="project-card">
          <img src={p3} alt="Project 3" />
        </div>
      </div>

      <button className="see-more">See more</button>
    </section>
  );
}
