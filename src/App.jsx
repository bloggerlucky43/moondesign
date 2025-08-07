import { useEffect, useState } from "react";
import "aos/dist/aos.css";
import AOS from "aos";
import "./App.css";
import Splash from "./component/splash";
import Homepage from "./component/homepage";
function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    AOS.init({
      delay: 200,
      duration: 2000,
      easing: "ease-in-out",
      once: false,
    });
  }, []);
  return <>{showSplash ? <Splash /> : <Homepage />}</>;
}

export default App;
