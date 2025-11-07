


import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import ProjectDetails from "./components/ProjectDetails";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div >
        <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Skills />
              <Education />
              <Projects />
              <Contact/>
              <Footer/>
            </>
          }
        />
        <Route path="/project/:id" element={<ProjectDetails />} />
      </Routes>
      </div>
    </>
  );
}

export default App;






// import React from "react";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import Skills from "./components/Skills";
// import Projects from "./components/Projects";
// import Education from "./components/Education";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";

// function App() {
//   return (
//     // 🔹 Full page wrapper with gradient background & text color
//     <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-black text-white transition-colors duration-500">
//       <Navbar />
//       <Hero />
//       <Skills />
//       <Education />
//       <Projects />
//       <Contact />
//       <Footer />
//     </div>
//   );
// }

// export default App;




// import React from "react";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import Skills from "./components/Skills";
// import Education from "./components/Education";
// import Projects from "./components/Projects";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";

// function App() {
//   return (
//     // 🔹 Full wrapper with gradient background & text-white
//     <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-black text-white transition-colors duration-500">
//       <Navbar />
//       <Hero />
//       <Skills />
//       <Education />
//       <Projects />
//       <Contact />
//       <Footer />
//     </div>
//   );
// }

// export default App;
