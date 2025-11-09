import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-scroll";

const navs = [
  { page: "home", text: "Home", path: "home" },
  { page: "education", text: "Education", path: "education" },
  { page: "skills", text: "Skills", path: "skills" },
  { page: "projects", text: "Projects", path: "projects" },
  { page: "contact Me", text: "Contact Me", path: "contactMe" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="h-15 fixed w-[90vw] flex flex-row justify-between border bg-[#171818]/50 backdrop-blur-lg text-white items-center rounded-[200px] z-100 my-6 px-4">
        <div className="px-4 ">
          <a href="#" className="text-lg md:text-2xl text-bold">
            PortFolio
          </a>
        </div>
        <div className="hidden sm:flex justify-between items-center gap-3 md:gap-12">
          {navs.map((nav, idx) => (
            <div key={idx} className="flex justify-center items-center">
              {/* <a
                href={`#${nav.path}`}
                className="hover:border-b-2 border-gray-800 text-sm md:text-lg"
              >
                {nav.text}
              </a> */}
              <Link
                smooth={true}
                duration={800} // <-- slower scroll speed
                offset={-80}
                to={nav.path}
                className="hover:border-b-2 border-gray-800 text-sm md:text-lg cursor-pointer"
              >
                {nav.text}
              </Link>
            </div>
          ))}
        </div>

        <div className="absolute right-10 sm:hidden ">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none cursor-pointer"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isOpen && (
          <div className=" relative mt-65 flex flex-col justify-center items-center gap-2 ">
            {navs.map((nav, idx) => (
              // <a
              //   key={idx}
              //   href={`#${nav.path}`}
              //   className="hover:border-b-2 bg-[#171818] backdrop-blur text-sm border p-1 px-2 rounded-lg"
              // >
              //   {nav.text}
              // </a>
              <Link
                key={idx}
                to={nav.path}
                offset={nav.path === "home" && -80}
                smooth={true}
                duration={200} // <-- slower scroll speed
                className="hover:border-b-2 bg-[#171818] backdrop-blur text-sm border p-1 px-2 rounded-lg cursor-pointer"
              >
                {nav.text}
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Navbar;
