import SplitText from "./splashscreen";
import Silk from "./background";
const Splash = () => {
  return (
    <div className="background-splash">
      <Silk
        speed={9.4}
        scale={1}
        color="#722316"
        noiseIntensity={1}
        rotation={0}
      />

      <div className="split">
        <SplitText
          text="MOON Designs..."
          className="split-text"
          delay={200}
          duration={3}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.3}
          rootMargin="-100px"
          textAlign="center"
        />
      </div>
    </div>
  );
};

export default Splash;
