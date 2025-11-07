



// const educations = [
//   {
//     title: "Daora (Master in Islamic Studids)",
//     institution: "Daka Mog Bajar Dilu Road Madrasa",
//     details: "Completed Dawra (Master’s) from Dilurod Madrasa, Moghbazar, Dhaka",
//   },
 
//   {
//     title: "Diploma: English & Computer Science",
//     institution: "Ahmad's Education",
//     details: "Completed Diploma in English and Computer Science from Ahmed’s Education",
//   },
// ];

// const Education = () => {
//   return (
//     <section
//       id="education"
//       className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300"
//     >
//       <h2
//         className="text-4xl font-bold mb-10
//                    bg-green-100 dark:bg-green-800
//                    text-green-600 dark:text-green-200
//                    px-6 py-3 rounded-full inline-block
//                    transition transform hover:scale-105"
//       >
//         Education
//       </h2>

//       <div className="w-full max-w-4xl space-y-6">
//         {educations.map((edu, idx) => (
//           <div
//             key={idx}
//             className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-sm hover:shadow-md transition"
//           >
//             <div className="flex items-start gap-4">
//               <div className="flex-shrink-0">
//                 <div className="w-14 h-14 rounded-full bg-green-50 dark:bg-green-900 flex items-center justify-center text-green-600 dark:text-green-200 font-semibold">
//                   {idx + 1}
//                 </div>
//               </div>

//               <div className="flex-1">
//                 <h3 className="text-2xl font-semibold mb-1">{edu.title}</h3>
//                 <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
//                   {edu.institution}
//                 </p>
//                 <p className="text-gray-700 dark:text-gray-200">
//                   {edu.details}
//                 </p>
//               </div>
//             </div>
//           </div>
//         ))}

      
        
//       </div>
//     </section>
//   );
// };

// export default Education;












// import React from "react";
// import { FaGraduationCap } from "react-icons/fa";

// const educations = [
//   {
//     title: "Daora (দাওরা)",
//     institution: "Daka Mog Bajar Dilu Road Madrasa",
//     details: "Daora পাস — মাস্টার্স সমতুল্য",
//     year: "2023",
//   },
//   {
//     title: "Hifz (হিফজ)",
//     institution: "Lokkhipur Bottoli Madrasa",
//     details: "পুরো কোরআন হিফজ সম্পন্ন",
//     year: "2021",
//   },
//   {
//     title: "Diploma: English & Computer Science",
//     institution: "Ahmad's Education",
//     details: "ইংরেজি এবং কম্পিউটার সায়েন্সে ডিপ্লোমা কোর্স সম্পন্ন",
//     year: "2022",
//   },
// ];

// const Education = () => {
//   return (
//     <section
//       id="education"
//       className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300"
//     >
//       {/* Headline */}
//       <h2
//         className="
//           text-4xl font-bold mb-10
//           bg-green-100 dark:bg-green-800
//           text-green-600 dark:text-green-200
//           px-6 py-3 rounded-full inline-block
//           transition transform hover:scale-105
//         "
//       >
//         Education
//       </h2>

//       <div className="w-full max-w-4xl space-y-6">
//         {educations.map((edu, idx) => (
//           <div
//             key={idx}
//             className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-sm hover:shadow-lg transition transform hover:scale-105 duration-300"
//           >
//             <div className="flex items-start gap-4">
//               {/* Icon */}
//               <div className="flex-shrink-0">
//                 <div className="w-14 h-14 rounded-full bg-green-50 dark:bg-green-900 flex items-center justify-center text-green-600 dark:text-green-200 text-xl">
//                   <FaGraduationCap />
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="flex-1">
//                 <div className="flex justify-between items-start flex-wrap gap-2">
//                   <h3 className="text-2xl font-semibold">{edu.title}</h3>
//                   <span className="text-sm text-gray-500 dark:text-gray-400">{edu.year}</span>
//                 </div>
//                 <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 mb-2">
//                   {edu.institution}
//                 </p>
//                 <p className="text-gray-700 dark:text-gray-200">{edu.details}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Education;











// import React from "react";
// import { FaGraduationCap, FaCertificate } from "react-icons/fa";

// const educations = [
//   {
//     title: "Daora (Master in Islamic Studids)",
//     institution: "Daka Mog Bajar Dilu Road Madrasa",
//     details: "Completed Dawra (Master’s) from Dilurod Madrasa, Moghbazar, Dhaka",
//     iconLeft: <FaGraduationCap className="text-green-600 dark:text-green-200 text-3xl" />,
//     iconRight: <FaCertificate className="text-green-500 dark:text-green-300 text-3xl" />,
//   },
//   {
//     title: "Diploma: English & Computer Science",
//     institution: "Ahmad's Education",
//     details: "Completed Diploma in English and Computer Science from Ahmed’s Education",
//     iconLeft: <FaGraduationCap className="text-green-600 dark:text-green-200 text-3xl" />,
//     iconRight: <FaCertificate className="text-green-500 dark:text-green-300 text-3xl" />,
//   },
// ];

// const Education = () => {
//   return (
//     <section
//       id="education"
//       className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300"
//     >
//       <h2
//         className="text-4xl font-bold mb-10
//                    bg-green-100 dark:bg-green-800
//                    text-green-600 dark:text-green-200
//                    px-6 py-3 rounded-full inline-block
//                    transition transform hover:scale-105"
//       >
//         Education
//       </h2>

//       <div className="w-full max-w-4xl space-y-6">
//         {educations.map((edu, idx) => (
//           <div
//             key={idx}
//             className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-between gap-4"
//           >
//             {/* Left Icon */}
//             <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 bg-green-50 dark:bg-green-900 rounded-full">
//               {edu.iconLeft}
//             </div>

//             {/* Text Content */}
//             <div className="flex-1 px-4">
//               <h3 className="text-2xl font-semibold mb-1">{edu.title}</h3>
//               <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
//                 {edu.institution}
//               </p>
//               <p className="text-gray-700 dark:text-gray-200">{edu.details}</p>
//             </div>

//             {/* Right Icon */}
//             <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 bg-green-50 dark:bg-green-900 rounded-full">
//               {edu.iconRight}
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Education;


















import React from "react";
import { FaBook, FaGraduationCap, FaLaptopCode } from "react-icons/fa";

const educations = [
  {
    title: "Daora (Master in Islamic Studids)",
    institution: "Daka Mog Bajar Dilu Road Madrasa",
    details: "Completed Dawra (Master’s) from Dilurod Madrasa, Moghbazar, Dhaka",
    icon: <FaBook className="text-green-600 dark:text-green-200 text-3xl" />,
  },
  {
    title: "Diploma: English & Computer Science",
    institution: "Ahmad's Education",
    details: "Completed Diploma in English and Computer Science from Ahmed’s Education",
    icon: <FaLaptopCode className="text-green-600 dark:text-green-200 text-3xl" />,
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500"
    >
      <h2
        className="text-4xl font-bold mb-10 mt-7
                   bg-green-100 dark:bg-green-800
                   text-green-600 dark:text-green-200
                   px-6 py-3 rounded-full inline-block
                   transition transform hover:scale-105"
      >
        Education
      </h2>

      <div className="w-full max-w-4xl space-y-6">
        {educations.map((edu, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-lg shadow-sm hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 flex items-center gap-4"
          >
            {/* Left Icon */}
            <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 bg-green-50 dark:bg-green-900 rounded-full">
              {edu.icon}
            </div>

            {/* Text Content */}
            <div className="flex-1">
              <h3 className="text-2xl font-semibold mb-1">{edu.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                {edu.institution}
              </p>
              <p className="text-gray-700 dark:text-gray-200">{edu.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
