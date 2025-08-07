// src/components/Services.jsx
import "./ui/services.css";
import mobile from "../../assets/app.jpg";
import website from "../../assets/web.jpg";
import content from "../../assets/content.jpg";

const Services = () => {
  return (
    <section className="services-section">
      <h2 className="services-title">My Services</h2>
      <div className="services-container">
        <div className="service-card">
          <img src={mobile} alt="Mobile App Design" />
          <p>Mobile App Design</p>
        </div>
        <div className="service-card">
          <img src={website} alt="Website Design" />
          <p>Website Design</p>
        </div>
        <div className="service-card">
          <img src={content} alt="Content Writing" />
          <p>Content Writing</p>
        </div>
      </div>
    </section>
  );
};

export default Services;
