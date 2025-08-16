import "../assets/thy/lib/animate/animate.min.css";
import "../assets/thy/css/bootstrap.min.css";
// import "../assets/thy/css/style.css";

import { useEffect } from "react";
import Goal from "../components/Goal";
import Effective from "../components/home/Effective";
import AccordianHome from "../components/home/AccordianHome";
import WhatsApp from "../components/home/WhatsApp";
import GateHome from "../components/home/GateHome";
import ButtonBaseDemo from "../components/ButtonBaseDemo";
import BBaner from "../components/BBaner";
import Picture from "../components/Picture";
import VideoTosHome from "../components/home/VideoTosHome";
import "../../public/lib/animate/animate.css";
import Additional from "./Aditional";

function Home() {
  useEffect(() => {
    document.title = "   دکتر صالح ناصری  ";
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <BBaner />
      <div className="p-4">
        <Goal />
        </div>
        <ButtonBaseDemo />
        <div className="p-4">
        <Picture />
       
       
        <GateHome />
        </div>

        
        <Effective />
    
        <VideoTosHome />
   
           

     
      <AccordianHome />
      <WhatsApp />
    </>
  );
}

export default Home;
