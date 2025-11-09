const projects = [
  {
    projectName: "IAIRGAURD",
    type: "*MTech Project",
    pic: "/assets/iairguard.png",
    techUsed: [
      "MongoDB",
      "ExpressJS",
      "ReactJS",
      "NodeJS",
      "Firebase",
      "Azure Cloud",
    ],
    description:
      "1) Built a real-time Full Stack Indoor Air Quality Monitoring Platform using MERN stack. 2) Used MQTT and pinggy for sending the data secure and fast from edge devices to database. 3) Optimized ReactJS application performance from 52% to 95%, improving user experience and engagement from IoT edge devices. ",
    link: "https://www.google.com",
  },
  {
    projectName: "Health Guider",
    type: "*Personal Project",
    pic: "/assets/iairguard.png",
    techUsed: [
      "Generative AI",
      "Gemini",
      "Python",
      "FastAPI",
      "Redis",
      "MongoDB",
      "ExpressJS",
      "ReactJS",
      "NodeJS",
      "Firebase",
      "Azure Cloud",
    ],
    description:
      "1) This project gives the recommendation based on the user persona where the questions were answered by the user. 2) As the Main Objectives are *[Minimize Pollutants, Minimize Power Usage, Maximize Comfort]. 3) It is Optimized on a regular period intervals and improving user experience and engagement from IoT edge devices and sensors. ",
    link: "https://www.google.com",
  },
];

function Projects() {
  return (
    <>
      <div className="h-full mb-10 text-white border-t ">
        <div className="mt-[18vh] md:mt-[10vh] lg:mt-[5vh]">
          <div className="flex items-center justify-center mb-5 font-bold text-2xl">
            Projects
          </div>
          <div className=" px-8 flex flex-col gap-5 items-center">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`flex flex-col sm:flex-row items-center gap-4 bg-gray-800 text-white text-sm w-[80vw] p-2 rounded-lg shadow-md ${
                  idx % 2 === 0 ? "self-start border-r" : "self-end border-l"
                }`}
              >
                <div className="group h-30 w-50 rounded-lg bg-white p-2 my-4">
                  <img
                    className="w-full h-full object-contain transition-transform duration-[3000ms] group-hover:scale-150"
                    src={project.pic}
                    alt="github logo"
                  />
                </div>
                <div className="border-t sm:border-t-0 sm:border-l p-4  bg-gray-800   w-full">
                  <div className="text-sm pb-1 flex justify-between">
                    <div>
                      <span className="font-bold ">Project Name: </span>
                      <span className="font-bold  text-yellow-300">
                        {project.projectName}
                      </span>
                    </div>
                    <a
                      href={project.link}
                      target="__blank"
                      className="underline text-blue-400"
                    >
                      Link
                    </a>
                  </div>

                  <div className="text-sm pb-1">
                    <span className="font-bold ">Project Type: </span>
                    <span className="text-yellow-300">{project.type}</span>
                  </div>
                  <div className="text-sm pb-1 flex">
                    <div className="w-[25vw] md:w-[10vw] font-bold text-white mb-1">
                      Tech Used:
                    </div>
                    <div className="text-yellow-300 flex flex-wrap gap-x-2">
                      {project.techUsed.map((t, idx) => (
                        <div
                          key={idx}
                          className="p-1 bg-black rounded-md m-1 text-xs"
                        >
                          {t}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="text-sm pb-1 flex gap-2">
                    <div className="font-bold mb-1">Description: </div>
                    <div className="text-yellow-300 gap-1">
                      {project.description
                        .split(".")
                        .filter((sentence) => sentence.trim() !== "")
                        .map((sentence, idx) => (
                          <div
                            key={idx}
                            className="text-xs flex flex-column gap-2"
                          >
                            {sentence.trim()}.
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Projects;
