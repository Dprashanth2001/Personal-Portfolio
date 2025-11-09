// import React, { useState } from "react";

// function ContactMe() {
//   const [formData, setFormData] = useState({
//     from: "",
//     to: "prashanthdurgam1011@gmail.com",
//     message: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData); // you can replace this with sendMail logic
//   };

//   return (
//     <>
//       <div className="h-full text-white border-t pb-20">
//         <div className="mt-[18vh]">
//           <div className="flex items-center justify-center mb-5 font-bold text-2xl">
//             Contact Me
//           </div>
//           <div className="px-8 flex flex-wrap justify-between items-center">
//             <div>
//               <div className="text-white w-fit text-white rounded-tl-md rounded-tr p-1 px-4 text-xs font-bold bg-blue-500 ">
//                 Message Here
//               </div>
//               <div className="h-60 w-60">
//                 <textarea
//                   className="w-full h-full text-black bg-white text-sm p-2 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-tr-md  rounded-bl-md rounded-br-md "
//                   placeholder="Type your message..."
//                 ></textarea>
//               </div>
//             </div>
//             {/* <div className="h-60 w-60 text-gray-500 mt-6 rounded-lg p-2 text-sm border">
//               <form className="">
//                 <div className="flex flex-col gap-2 w-full">
//                   <div>From: </div>
//                   <div className="w-full bg-white text-black">
//                     <input
//                       className="w-full border-none h-6 px-2"
//                       type="text"
//                       name="from"
//                       id="from"
//                     />
//                   </div>
//                 </div>
//                 <div className="flex flex-col gap-2 w-full mt-2">
//                   <div>To: </div>
//                   <div className="w-full bg-white text-black">
//                     <input
//                       className="w-full border-none h-6 px-2"
//                       type="text"
//                       name="to"
//                       id="to"
//                     />
//                   </div>
//                 </div>
//                 <div className="w-30 bg-blue-500 text-white rounded-xl flex items-center justify-center my-4 p-2">
//                   <button type="submit">Send</button>
//                 </div>
//               </form>
//             </div> */}
//             <div className="h-auto w-60 text-gray-500 mt-6 rounded-lg p-3 text-sm border bg-gray-900">
//               <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//                 <div className="flex flex-col gap-1 w-full">
//                   <label htmlFor="from" className="text-white">
//                     From:
//                   </label>
//                   <input
//                     className="w-full bg-white text-black rounded px-2 py-1 focus:outline-none"
//                     type="text"
//                     name="from"
//                     id="from"
//                     value={formData.from}
//                     onChange={handleChange}
//                     placeholder="Your email"
//                   />
//                 </div>

//                 <div className="flex flex-col gap-1 w-full">
//                   <label htmlFor="to" className="text-white">
//                     To:
//                   </label>
//                   <input
//                     className="w-full bg-gray-200 text-black rounded px-2 py-1"
//                     type="text"
//                     name="to"
//                     id="to"
//                     value={formData.to}
//                     readOnly
//                   />
//                 </div>

//                 <div className="flex flex-col gap-1 w-full">
//                   <label htmlFor="message" className="text-white">
//                     Message:
//                   </label>
//                   <textarea
//                     className="w-full bg-white text-black rounded px-2 py-1 h-24 resize-none focus:outline-none"
//                     name="message"
//                     id="message"
//                     value={formData.message}
//                     onChange={handleChange}
//                     placeholder="Type your message..."
//                   ></textarea>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-xl py-2 mt-3 transition-all"
//                 >
//                   Send
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default ContactMe;

// import React from "react";

// function ContactMe() {
//   return (
//     <>
//       <div className="h-full mb-10 sm:mb-20 lg:mb-30 text-white border-t">
//         <div className="mt-[20vh] md:mt-[13vh] lg:mt-[8vh]">
//           <div className="flex items-center justify-center mb-5  font-bold text-2xl lg:mb-10">
//             Contact Me
//           </div>
//           <div className=" px-8 flex flex-wrap gap-10 items-center justify-center "></div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default ContactMe;

import React from "react";

function ContactMe() {
  return (
    <>
      <div className="h-full w-full pb-20 text-white border-t ">
        <div className="mt-[5vh] flex flex-col items-center justify-center px-6">
          <div className="text-2xl md:text-3xl font-bold mb-3">Contact Me</div>
          <p className="md:mt-5 text-gray-300 text-center text-sm md:text-base mb-10">
            Let's connect! Feel free to reach out for{" "}
            <span className="p-1 rounded-xl border bg-white text-black m-1 ">
              collaborations, internships
            </span>
            or any opportunities. I’m always open to discussing new projects,
            ideas.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-10 w-full ">
            <div className="flex flex-col gap-3 bg-[#171818]/60 backdrop-blur-lg p-5 rounded-xl  border border-gray-700 w-[70vw] ">
              <div>
                <span className="font-bold lg:text-lg mr-2">Email: </span>
                <a
                  href="mailto:prashanthdurgam1011@gmail.com"
                  className="text-yellow-400 hover:underline text-xs lg:text-lg"
                >
                  prashanthdurgam1011@gmail.com
                </a>
              </div>
              <div className="flex flex-col sm:flex-row md:items-center ">
                <span className="font-bold mb-2 mr-2 md:mb-0 ">LinkedIn: </span>
                <a
                  href="https://www.linkedin.com/in/dprashanth1011/"
                  target="_blank"
                  className="text-yellow-400 hover:underline text-xs break-all"
                >
                  https://www.linkedin.com/in/dprashanth1011/
                </a>
              </div>
              <div className="font-bold  flex flex-col md:flex-row md:items-center">
                <span className="mr-2">GitHub: </span>
                <a
                  href="https://github.com/prashanth10112001"
                  target="_blank"
                  className="text-yellow-400 hover:underline text-xs break-all"
                >
                  https://github.com/prashanth10112001
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactMe;
