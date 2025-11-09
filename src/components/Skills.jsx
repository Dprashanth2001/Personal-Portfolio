const skills = [
  {
    languange: "*Java",
    pic: "/assets/java.png",
  },
  {
    languange: "Python",
    pic: "/assets/python.png",
  },
  {
    languange: "Javascript",
    pic: "/assets/js.png",
  },
  {
    languange: "*ReactJS",
    pic: "/assets/react.png",
  },
  {
    languange: "GitHub",
    pic: "/assets/github.png",
  },
  {
    languange: "MongoDB",
    pic: "/assets/mongodb.png",
  },
  {
    languange: "*DSA",
    pic: "/assets/problem_solver.png",
  },
];

function Skills() {
  return (
    <>
      <div className="h-full mb-10 sm:mb-20 lg:mb-30 text-white border-t">
        <div className="mt-[20vh] md:mt-[13vh] lg:mt-[8vh]">
          <div className="flex items-center justify-center mb-5  font-bold text-2xl lg:mb-10">
            Skills
          </div>
          <div className=" px-8 flex flex-wrap gap-10 items-center justify-center ">
            {skills.map((skill, idx) => (
              <div key={idx}>
                <div className="text-center text-sm lg:text-lg pb-1">
                  {skill.languange}
                </div>

                <div className="group h-20 w-20 lg:h-30 lg:w-30 rounded-lg bg-white p-2">
                  <img
                    className="w-full h-full object-contain transition-transform duration-[3000ms] group-hover:rotate-[360deg]"
                    src={skill.pic}
                    alt="github logo"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Skills;
