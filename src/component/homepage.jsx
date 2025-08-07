import Nav from "../pages/components/nav";
import Heading from "../pages/components/heading";
import About from "../pages/components/About";
import Services from "../pages/components/services";
import Projects from "../pages/components/Projects";
import Form from "../pages/components/Form";
const Homepage = () => {
  return (
    <>
      <div className="app-container">
        <div data-aos="fade-up" className="nav-section">
          <Nav />
        </div>
        <div data-aos="fade-down" className="heading-section">
          <Heading />
        </div>
        <div data-aos="fade-up" className="about-section">
          <About />
        </div>
        <div data-aos="flip-right" className="service-container">
          <Services />
        </div>
        <div data-aos="zoom-in" className="project-container">
          <Projects />
        </div>
        <div data-aos="flip-left" className="form-container">
          <Form />
        </div>
      </div>
    </>
  );
};

export default Homepage;
