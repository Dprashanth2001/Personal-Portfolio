const institutes = [
  {
    level: "SSC",
    institute: "Sri Vasavi High School",
    score: 9.2,
    place: "Asifabad, Telangana",
    from: "2016 - 2017",
  },
  {
    level: "Intermediate",
    institute: "Sri Chaitanya Junior Kalasala",
    score: 959,
    place: "Hyderabad, Telangana",
    from: "2017 - 2019",
  },
  {
    level: "B.E.",
    institute: "Chaitanya Bharathi Intitute Of Technology",
    score: 8.09,
    place: "Hyderabad, Telangana",
    from: "2019 - 2023",
  },
  {
    level: "M.Tech",
    institute: "National Institute Of Technology, Durgapur",
    score: 8.35,
    place: "Durgapur, West Bengal",
    from: "2024 - 2026",
  },
];

function Education() {
  return (
    <>
      <div className="h-fit mb-20 text-white border-t">
        <div className="mt-[20vh] sm:mt-[10vh] md:mt-[10vh] lg:mt-[8vh]">
          <div className="flex items-center justify-center mb-5 md:mb-15 font-bold text-2xl">
            Education
          </div>
          <div className=" px-8 flex flex-wrap gap-10 items-center justify-center">
            {institutes.map((i, idx) => (
              <div key={idx} className="">
                <div className="w-fit text-white rounded-tl-md rounded-tr p-1 px-4 text-xs font-bold bg-blue-500 ">
                  {i.level}
                </div>
                <div className="h-40 w-70 sm:w-90 md:h-80 md:w-100 border-l p-4  bg-gray-800 rounded-tr-md rounded-bl-md rounded-br-md md:rounded-tr-2xl md:rounded-bl-2xl md:rounded-br-2xl flex flex-col justify-center gap-2 md:gap-3">
                  <div className="text-sm md:text-2xl pb-1">
                    <span className="font-bold ">Institute: </span>
                    <span className="text-yellow-300">{i.institute}</span>
                  </div>
                  <div className="text-sm md:text-2xl pb-1">
                    <span className=" ">Score: </span>
                    <span className="text-yellow-300 font-bold">
                      *{i.score}
                    </span>
                  </div>
                  <div className="text-sm md:text-2xl pb-1">
                    <span className="font-bold ">Duration: </span>
                    <span className="text-yellow-300">{i.from}</span>
                  </div>
                  <div className="text-sm md:text-2xl pb-1">
                    <span className="font-bold ">Place: </span>
                    <span className="text-yellow-300">{i.place}</span>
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

export default Education;
