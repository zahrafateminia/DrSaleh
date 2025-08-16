// App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home.js";
import Layout from "./Layout.js";

import About from "./pages/About.js";
import Consulting from "./pages/Consulting.js";

import Patients from "./pages/Patients.js";
import Patient1 from "./pages/Patient1.js";
import Patient2 from "./pages/Patient2.js";

import Categorty1 from "../src/pages/Category1.js"
import Categorty2 from "../src/pages/Category2.js"
import Categorty3 from "../src/pages/Category3.js"
import Categorty4 from "../src/pages/Category4.js"

import PageTemplate from "./pages/PageTemplate.js";
import NewBlog from "./pages/Blog.js";
 

import TOs from "../src/pages/Tos.js"
import GateTrainer from "./pages/GateTrainer.js";
import Postural from "./pages/Postural.js";
import Dry from "./pages/Dry.js";
import Crps from "./pages/Crps.js";
import Excersice from "./pages/Excersice.js";
import SonoGraphy from "./pages/SonoGraphy.js";
import WhatIs from "./pages/WhatIs.js";
import BackPain from "./pages/BackPain.js";
 
import "./App.css"
import NotFound from "./pages/NotFound.js";

import "./assets/thy/css/style.css";
 
import Nav from "./components/Manual.js"

function App() {
  return (

    <Layout>
    <Routes>             

        <Route path="/test" element={<Nav />} />
        <Route index element={<Home />} />
        <Route  path="/*" element={<NotFound />} />
          
        <Route path="/contact" element={<PageTemplate />} />  
        <Route path="/blog" element={<NewBlog />} />    
        <Route path="/about-us" element={<About />} />
        <Route path="/visit" element={<PageTemplate />} /> 
        <Route path="/consulting-physiotherapy" element={<Consulting />} />

        <Route path="/patients" element={<Patients />} />           
        <Route path="patient2" element={<Patient2 />} />
        <Route path="patient1" element={<Patient1 />} />      

        <Route path="/category1" element={<Categorty1 />} />
        <Route path="/category2" element={<Categorty2 />} />
        <Route path="/category3" element={<Categorty3 />} />
        <Route path="/category4" element={<Categorty4 />} />
 
        <Route path="/gait-trainer-in-physiotherapy" element={<GateTrainer />} />
        <Route path="/postural-drainage" element={<Postural />} />
        <Route path="/tos" element={<TOs />} />
        <Route path="/dryneedling" element={<Dry />} />
        <Route path="/exercise-in-physiotherapy" element={<Excersice />} />
        <Route path="/crps" element={<Crps />} />
        <Route path="/rusi" element={<SonoGraphy />} />
        <Route path="/what-is-physiotherapy" element={<WhatIs />} />
        <Route path="/back-pain" element={<BackPain />} />

        {/* <Route path="/test" element={<Test />} /> */}

     </Routes>
    </Layout>
   
  );
}

export default App;
