import React from "react";
import Home from "./Home";
import Navbar from "./Navbar";
import Education from "./Education";
import Skills from "./Skills";
import Projects from "./Projects";
import ContactMe from "./ContactMe";

function Dashboard() {
  return (
    <>
      <div className="bg-black">
        <div className="w-full flex justify-center">
          <Navbar />
        </div>
        <div className="" id="home">
          <Home />
        </div>
        <div id="education">
          <Education />
        </div>

        <div id="skills">
          <Skills />
        </div>

        <div id="projects">
          <Projects />
        </div>

        <div id="contactMe">
          <ContactMe />
        </div>
      </div>
    </>
  );
}

export default Dashboard;
