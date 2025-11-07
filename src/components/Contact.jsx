


import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you ${formData.name}! Your message has been submitted. (This is just a demo.)`
    );
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="py-24 px-6 md:px-16 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-500"
    >
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold mb-3 bg-blue-100 dark:bg-blue-800 text-blue-600 dark:text-blue-200 px-8 py-3 rounded-full inline-block transition transform hover:scale-110 hover:bg-blue-200 dark:hover:bg-blue-700 shadow-lg">
          Contact Me
        </h2>
        <p className="text-gray-700 dark:text-gray-300 text-lg">
          I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Contact Info Card */}
        <div className="flex flex-col gap-8 p-8 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border border-white/20 dark:border-gray-700/20 rounded-2xl shadow-xl">
          <div className="flex items-center gap-4">
            <FaEnvelope className="text-blue-500 text-2xl" />
            <div>
              <p className="font-semibold text-gray-800 dark:text-gray-200">Email</p>
              <p className="text-gray-600 dark:text-gray-300">hiibrahimdev@gmail.com</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <FaPhone className="text-green-500 text-2xl" />
            <div>
              <p className="font-semibold text-gray-800 dark:text-gray-200">Phone</p>
              <p className="text-gray-600 dark:text-gray-300">+8801612978977</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <FaWhatsapp className="text-green-600 text-2xl" />
            <div>
              <p className="font-semibold text-gray-800 dark:text-gray-200">WhatsApp</p>
              <p className="text-gray-600 dark:text-gray-300">+8801612978977</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5 p-8 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md border border-white/20 dark:border-gray-700/20 rounded-2xl shadow-xl transition-all duration-300 hover:scale-[1.01]"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="p-4 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white placeholder-gray-400 dark:placeholder-gray-300 transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="p-4 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white placeholder-gray-400 dark:placeholder-gray-300 transition"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="p-4 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white placeholder-gray-400 dark:placeholder-gray-300 transition"
          ></textarea>
          <button
            type="submit"
            className="bg-blue-500 text-white py-4 rounded-lg hover:bg-blue-600 transition font-semibold shadow-md hover:shadow-lg"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;





//updet




// import React, { useState } from "react";
// import emailjs from "@emailjs/browser";
// import { FaEnvelope, FaPhone, FaWhatsapp } from "react-icons/fa";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     message: "",
//   });

//   const [loading, setLoading] = useState(false);
//   const [successMsg, setSuccessMsg] = useState("");

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setLoading(true);

//     // EmailJS integration (replace with your own Service ID, Template ID, User ID)
//     emailjs
//       .send(
//         "YOUR_SERVICE_ID",
//         "YOUR_TEMPLATE_ID",
//         formData,
//         "YOUR_PUBLIC_KEY"
//       )
//       .then(
//         (result) => {
//           console.log(result.text);
//           setSuccessMsg("Message sent successfully!");
//           setFormData({ name: "", email: "", message: "" });
//           setLoading(false);
//         },
//         (error) => {
//           console.log(error.text);
//           setSuccessMsg("Something went wrong. Try again.");
//           setLoading(false);
//         }
//       );
//   };

//   return (
//     <section
//       id="contact"
//       className="py-20 px-6 md:px-16 bg-gray-100 dark:bg-gray-900"
//     >
//       <h2 className="text-4xl font-bold mb-12 text-center text-blue-500">
//         Contact Me
//       </h2>

//       <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
//         {/* Contact Info */}
//         <div className="flex flex-col gap-6">
//           <div className="flex items-center gap-4 text-gray-800 dark:text-gray-200">
//             <FaEnvelope className="text-2xl text-blue-500" /> 
//             <span>example@email.com</span>
//           </div>
//           <div className="flex items-center gap-4 text-gray-800 dark:text-gray-200">
//             <FaPhone className="text-2xl text-green-500" /> 
//             <span>+880 1234 567890</span>
//           </div>
//           <div className="flex items-center gap-4 text-gray-800 dark:text-gray-200">
//             <FaWhatsapp className="text-2xl text-green-600" /> 
//             <span>+880 1234 567890</span>
//           </div>
//         </div>

//         {/* Contact Form */}
//         <form
//           onSubmit={handleSubmit}
//           className="flex flex-col gap-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md"
//         >
//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//             className="p-3 rounded-md border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Your Email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//             className="p-3 rounded-md border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
//           />
//           <textarea
//             name="message"
//             placeholder="Your Message"
//             value={formData.message}
//             onChange={handleChange}
//             required
//             rows="5"
//             className="p-3 rounded-md border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
//           ></textarea>

//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
//           >
//             {loading ? "Sending..." : "Send Message"}
//           </button>

//           {successMsg && (
//             <p className="mt-2 text-green-500 dark:text-green-400">{successMsg}</p>
//           )}
//         </form>
//       </div>
//     </section>
//   );
// };

// export default Contact;
