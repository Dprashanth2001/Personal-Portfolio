import { useEffect, useState } from "react";
import profile from "../assets/profile.png";

function Home() {
  const [prof, setProf] = useState("");
  const fullText = "Aspiring Software Developer Engineer";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index++;
      if (index > fullText.length) {
        index = 0; // reset index
      }
      setProf(fullText.slice(0, index));
    }, 100);

    return () => clearInterval(interval);
  }, []);

  //   sm: (≥640px)
  // md: (≥768px)
  // lg: (≥1024px)
  // xl: (≥1280px)
  // 2xl: (≥1536px)

  return (
    <div className="h-fit mt-20 mb-15 text-white p-8 flex items-center  gap-2 sm:gap-15 md:gap-2 flex-col sm:flex-row">
      <div className="w-40 h-50 sm:w-40 sm:h-60 md:w-60 md:h-80 lg:w-60 lg:h-80  rounded-lg border overflow-hidden">
        <img
          src={profile}
          alt="Profile"
          className="h-full w-full object-cover rounded-lg"
        />
      </div>
      <div className="sm:hidden text-xl  font-bold">Prashanth Durgam</div>
      <div className="md:ml-10 lg:ml-30 xl:ml-30">
        <div className="hidden sm:flex text-xs sm:text-xl md:text-xl lg:text-3xl font-bold">
          Prashanth Durgam
        </div>
        <div className="text-xs font-bold sm:text-lg md:text-xl lg:text-2xl mt-2 text-yellow-400 ">
          {prof}
          <span className="animate-pulse"> |</span>
        </div>
      </div>
    </div>
  );
}

export default Home;
