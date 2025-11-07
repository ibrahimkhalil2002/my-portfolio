// import React from "react";

// const About = () => {
//   return (
//     <section
//       id="about"
//       className="min-h-screen flex flex-col justify-center items-center px-6 md:px-20 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500"
//     >
//       <div className="max-w-4xl text-center md:text-left min-h-screen flex flex-col justify-center items-center">
//         <h2
//         className="
//           text-4xl font-bold mb-10 
//           bg-blue-100 dark:bg-blue-800 
//           text-blue-600 dark:text-blue-200 
//           px-6 py-3 rounded-full 
//           inline-block 
//           transition transform hover:scale-110 hover:bg-blue-200 dark:hover:bg-blue-700
//         "
//       >
//         About Me
//       </h2>
//         <p className="text-lg mb-4">
//           Hi! I'm <span className="font-semibold">Ibrahim</span>, a passionate Full Stack Developer. 
//           My programming journey started with HTML, CSS, and JavaScript, and I gradually moved to React, Node.js, and Tailwind CSS. 
//           I love building modern, responsive, and user-friendly web applications.
//         </p>
//         <p className="text-lg mb-4">
//           I enjoy solving real-world problems with clean code and innovative solutions. 
//           I also love exploring new technologies and improving my skills continuously.
//         </p>
//         <p className="text-lg mb-4">
//           Outside programming, I have a variety of hobbies — I enjoy sports, painting, and spending time in nature. 
//           I believe having creative hobbies helps me think better and stay productive in coding.
//         </p>
//         <p className="text-lg">
//           I am enthusiastic, detail-oriented, and always eager to collaborate on exciting projects. 
//           My goal is to create applications that not only work perfectly but also provide a great user experience.
//         </p>
//       </div>
//     </section>
//   );
// };

// export default About;











import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center px-6 md:px-16 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 text-gray-900 dark:text-white transition-colors duration-500 "
    >
      <div className="max-w-4xl text-center flex flex-col items-center mt-4">
        {/* Title */}
        <h2
          className="text-4xl font-extrabold mb-10 text-blue-600 dark:text-blue-300 
                     bg-blue-100 dark:bg-blue-800 px-6 py-3 rounded-full inline-block
                     transition transform hover:scale-105 hover:bg-blue-200 dark:hover:bg-blue-700"
        >
          About Me
        </h2>

        {/* Image */}
        <div className="flex justify-center mb-8">
          <img
            src="/ami.png" // এখানে তোমার নিজের ছবির লিংক দাও
            alt="Ibrahim"
            className="w-100 h-70 object-cover rounded-2xl shadow-xl border-4 border-blue-200 dark:border-gray-700 hover:scale-105 transition-transform duration-300 "
          />
        </div>

        {/* Text */}
        <div className="text-lg leading-relaxed max-w-2xl space-y-4">
          <p>
            Hi! I’m{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              Ibrahim khalil
            </span>, a passionate{" "}
            <span className="font-semibold">Frontend Developer</span> with a growing
            interest in full-stack web development. I specialize in building
            modern, responsive, and user-friendly websites that deliver a smooth
            and engaging experience.
          </p>

          <p>
            My core skills include{" "}
            <span className="font-medium">
              HTML, CSS, Tailwind CSS, Bootstrap, JavaScript, and React
            </span>. Recently, I’ve been exploring{" "}
            <span className="font-medium">Next.js</span> for advanced frontend
            development and diving deeper into backend technologies like{" "}
            <span className="font-medium">Node.js, Express.js, MongoDB, and Mongoose</span>{" "}
            to strengthen my full-stack capabilities.
          </p>

          <p>
            I’m currently focused on improving my backend skills while
            maintaining my passion for clean UI design and smooth user
            experience. I love learning new tools and continuously improving my
            development workflow.
          </p>

          <p>
            My goal is to become a skilled full-stack developer capable of
            turning creative ideas into real-world web applications that are
            fast, efficient, and visually appealing.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

