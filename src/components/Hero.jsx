// import React from "react";
// import { Github, Linkedin, Facebook, FileDown } from "lucide-react";

// const Hero = () => {
//   return (
//     <section
//       id="hero"
//       className="min-h-screen flex flex-col-reverse md:flex-row justify-center items-center px-6 md:px-20 gap-10 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300"
//     >
//       {/* Left Side (Text Info) */}
//       <div className="flex-1 flex flex-col justify-center text-center md:text-left space-y-6">
//         <h1 className="text-4xl md:text-5xl font-bold">
//           Hi, I'm <span className="text-blue-500">Ibrahim khalil</span>
//         </h1>
//         <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300">
//           Fronend Developer 💻
//         </h2>
//         <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto md:mx-0">
//           I build modern, responsive, and user-friendly web applications with
//           React, Node.js, and Tailwind CSS.
//         </p>

//         {/* Resume Download Button */}
//         <div>
//           <a
//             href="/resume.pdf" // 🔹 তোমার resume.pdf ফাইল public ফোল্ডারে রাখো
//             download
//             className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
//           >
//             <FileDown size={20} />
//             Download Resume
//           </a>
//         </div>

//         {/* Social Links */}
//         <div className="flex justify-center md:justify-start space-x-6 text-gray-700 dark:text-gray-300">
//           <a
//             href="https://github.com/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="hover:text-blue-500 transition"
//           >
//             <Github size={28} />
//           </a>
//           <a
//             href="https://linkedin.com/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="hover:text-blue-500 transition"
//           >
//             <Linkedin size={28} />
//           </a>
//           <a
//             href="https://facebook.com/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="hover:text-blue-500 transition"
//           >
//             <Facebook size={28} />
//           </a>
//         </div>
//       </div>

//       {/* Right Side (Profile Photo) */}
//       <div className="flex-1 flex justify-center md:justify-end">
//         <img
//           src="/profile.png" // 🔹 তোমার ছবি public ফোল্ডারে "profile.png" নামে রাখো
//           alt="Profile"
//           className="w-56 h-56 md:w-72 md:h-72 rounded-full object-cover shadow-lg border-4 border-blue-500"
//         />
//       </div>
//     </section>
//   );
// };

// export default Hero;








import React from "react";
import { Github, Linkedin, Facebook, FileDown } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col md:flex-row justify-center items-center px-6 md:px-20 gap-10 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500"
    >
      {/* ✅ Left Side (Text Info) */}
      <div className="flex-1 flex flex-col justify-center text-center md:text-left space-y-6 order-3 md:order-1">
        <h1 className="text-4xl md:text-5xl font-bold">
          Hi, I'm <span className="text-blue-500">Ibrahim Khalil</span>
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300">
          Frontend Developer 💻
        </h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto md:mx-0">
          I build modern, responsive, and user-friendly web applications with
          React, Node.js, and Tailwind CSS.
        </p>

        {/* ✅ Resume Download Button */}
        <div>
          <a
            href="/resume.pdf" // 🔹 তোমার resume.pdf ফাইল public ফোল্ডারে রাখো
            download
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md hover:shadow-lg transition"
          >
            <FileDown size={20} />
            Download Resume
          </a>
        </div>

        {/* ✅ Social Links */}
        <div className="flex justify-center md:justify-start space-x-6 text-gray-700 dark:text-gray-300">
          <a
            href="https://github.com/ibrahimkhalil2002"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition"
          >
            <Github size={28} />
          </a>
          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition"
          >
            <Linkedin size={28} />
          </a>
          <a
            href="https://www.facebook.com/profile.php?id=61578762492967"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition"
          >
            <Facebook size={28} />
          </a>
        </div>
      </div>

      {/* ✅ Right Side (Profile Photo) */}
      <div className="flex-1 flex justify-center md:justify-end order-1 md:order-2 mt-20 md:mt-0">
        <img
          src="/profile.png" // 🔹 তোমার ছবি public ফোল্ডারে "profile.png" নামে রাখো
          alt="Profile"
          className="w-56 h-56 md:w-72 md:h-72 rounded-full object-cover shadow-lg border-4 border-blue-500 transition-transform duration-300 hover:scale-105"
        />
      </div>
    </section>
  );
};

export default Hero;
