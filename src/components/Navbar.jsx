// import React, { useState, useEffect } from "react";
// import { Sun, Moon, Menu, X } from "lucide-react"; // আইকনগুলোর জন্য

// const Navbar = () => {
//   const [isDarkMode, setIsDarkMode] = useState(false);
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // পেজ লোড হলে পূর্বের থিম চেক করবে
//   useEffect(() => {
//     if (localStorage.theme === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
//       document.documentElement.classList.add("dark");
//       setIsDarkMode(true);
//     } else {
//       document.documentElement.classList.remove("dark");
//       setIsDarkMode(false);
//     }
//   }, []);

//   // থিম পরিবর্তনের ফাংশন
//   const toggleTheme = () => {
//     if (isDarkMode) {
//       document.documentElement.classList.remove("dark");
//       localStorage.theme = "light";
//       setIsDarkMode(false);
//     } else {
//       document.documentElement.classList.add("dark");
//       localStorage.theme = "dark";
//       setIsDarkMode(true);
//     }
//   };

//   return (
//     <nav className="fixed w-full top-0 left-0 z-50 bg-gray-100 dark:bg-gray-900 shadow-md transition-colors duration-300">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16 items-center">
//           {/* Logo */}
//           <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
//             Ibrahim
//           </h1>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-8 text-gray-700 dark:text-gray-300">
//             <a href="#hero" className="hover:text-blue-500">Home</a>
//             <a href="#about" className="hover:text-blue-500">About</a>
//             <a href="#skills" className="hover:text-blue-500">Skills</a>
//             <a href="#projects" className="hover:text-blue-500">Projects</a>
//             <a href="#contact" className="hover:text-blue-500">Contact</a>

//             {/* Dark/Light Mode Toggle */}
//             <button
//               onClick={toggleTheme}
//               className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
//             >
//               {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             className="md:hidden text-gray-700 dark:text-gray-300"
//             onClick={() => setIsMenuOpen(!isMenuOpen)}
//           >
//             {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 space-y-2 py-4 px-6">
//           <a href="#hero" onClick={() => setIsMenuOpen(false)}>Home</a>
//           <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
//           <a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a>
//           <a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a>
//           <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>

//           {/* Dark Mode Button */}
//           <button
//             onClick={toggleTheme}
//             className="flex items-center space-x-2 p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700 transition"
//           >
//             {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
//             <span>{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
//           </button>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;



//updt





import React, { useState, useEffect } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true); // default dark mode
  const [activeSection, setActiveSection] = useState("hero");
  const [isOpen, setIsOpen] = useState(false);

  const sections = ["hero", "about", "skills", "education", "projects", "contact"];

  // Toggle Dark/Light Mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Smooth Scroll + Active Section Highlight
  const handleScroll = () => {
    const scrollPos = window.scrollY + 150; // adjust offset
    sections.forEach((section) => {
      const el = document.getElementById(section);
      if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
        setActiveSection(section);
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    // Set initial dark mode class
    if (darkMode) document.documentElement.classList.add("dark");
    return () => window.removeEventListener("scroll", handleScroll);
  }, [darkMode]);

  const handleLinkClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gray-900 dark:bg-gray-900 shadow-md transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6 md:px-16">
        {/* Logo */}
        <div className="text-2xl font-bold text-white">MyPortfolio</div>

        {/* Links */}
        <ul className="hidden md:flex gap-8 items-center">
          {sections.map((section) => (
            <li
              key={section}
              className={`cursor-pointer transition-colors duration-300 ${
                activeSection === section
                  ? "text-blue-400 font-semibold"
                  : "text-gray-300 hover:text-blue-400"
              }`}
              onClick={() => handleLinkClick(section)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </li>
          ))}

          {/* Resume Button */}
          <li>
            <a
              href="/resume.pdf" // এখানে তোমার resume path দিবে
              target="_blank"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Dark/Light Mode */}
        <button
          onClick={toggleDarkMode}
          className="ml-4 p-2 rounded-full bg-gray-700 text-white transition hover:bg-gray-600"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden ml-4 text-white text-2xl"
        >
          {isOpen ? "✖" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-gray-900 text-white px-6 py-4 flex flex-col gap-4">
          {sections.map((section) => (
            <li
              key={section}
              className={`cursor-pointer transition-colors duration-300 ${
                activeSection === section
                  ? "text-blue-400 font-semibold"
                  : "hover:text-blue-400"
              }`}
              onClick={() => handleLinkClick(section)}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </li>
          ))}

          <li>
            <a
              href="/resume.pdf" // resume path
              target="_blank"
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Resume
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
