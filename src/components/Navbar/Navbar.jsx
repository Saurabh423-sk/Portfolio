import { useEffect, useState } from "react";
import { HiMenuAlt1, HiX } from "react-icons/hi";
import { VscGithub } from "react-icons/vsc";
import { FaLinkedin } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { IoCall } from "react-icons/io5";



const Navbar = () => {
const [isOpen , setIsOpen] = useState (false);
const [activeSection,setActiveSection] = useState("");
const [isScrolled, setIsScrolled] = useState (false);

useEffect(() => {
  const handleScroll = () =>{
    setIsScrolled(window.scrollY > 50);
  };
  window.addEventListener("scroll" , handleScroll);
  return() => window.removeEventListener("scroll",handleScroll);
},[]);


const handleMenuItem =(sectionId) =>{
  setActiveSection(sectionId);
  setIsOpen(false);

  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
}


const menuItems = [
  {id:"about",label:"About"},
  {id:"skills",label:"Skills"},
  {id:"experience",label:"Experience"},
  {id:"project",label:"Project"},
  {id:"education",label:"Education"},
  
]

  return (
    <nav className={` fixed py-6 top-0 w-full transition duration-200 px-[7vw] md:px-[7vw] lg:px-[20vw] z-99 ${ isScrolled ? "bg-[#121135] shadow-md" : "bg-transparent" }`}>
      <div className="text-white  flex justify-between items-center font-semibold  ">
      <div className=" text-xl ">
      <span className="text-[#8245ec] ">&lt;</span>
      <span className="text-white">Saurabh </span>  
      <span className="text-white">Kumar</span>
      <span className="text-[#8245ec]">&gt;</span>
      </div>

      <ul className="md:flex  space-x-8 text-gray-200 font-semibold hidden">
          {menuItems.map((item) =>(
            <li key={item.id} className={`cursor-pointer hover:text-[#8673ff] duration-200
                ${activeSection === item.id ? "text-[#8673ff]" : ""}`}>
              <button onClick={() => handleMenuItem(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
      </ul>
        
        <div className="space-x-4 hidden md:flex">

         <a href="tel:+919102637198"
          target="_blank"
          className="text-gray-200 hover:text-[#8673ff] text-lg">
          <IoCall /> </a>

           <a href="mailto:your.saurabhsmp423@gmail.com"
          target="_blank"
          className="text-gray-200 hover:text-[#8673ff] text-lg">
           <SiGmail /> </a>
         
          <a href="https://github.com/Saurabh423-sk"
          target="_blank"
          className="text-gray-200 hover:text-[#8673ff] ">
          <VscGithub />
          </a>

          <a href="https://www.linkedin.com/in/saurabh-kumar2024/"
          target="_blank"
          className="text-gray-200 hover:text-[#8673ff]">
          <FaLinkedin />
          </a>
        </div>

        <div className="md:hidden ">
        {
          isOpen ? (
            <HiX className="text-3xl text-[#dbdae2] cursor-pointer transition duration-500" onClick={()=> setIsOpen(false)} />) : (
              <HiMenuAlt1  className="text-3xl text-[#dbdae2] cursor-pointer transition duration-500" onClick={()=> setIsOpen(true)} />
            
          )
        }

        </div>
      </div>
      {isOpen && (
        <div className=" absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#2c2a44] bg-opacity-50  backdrop-blur-md z-50 rounded-lg shadow-lg">
          <ul className="flex flex-col items-center space-y-4 py-4 text-gray-200">
          {menuItems.map((item) => (
              <li key={item.id} className={` cursor-pointer hover:text-[#8245ec] duration-200 ${activeSection === item.id ? "text-[#8245ec] ": "" } ` }>
              
              <button onClick={() => handleMenuItem(item.id)}>
                {item.label}
              </button>
              
               </li>
          ))}
          <div className="flex space-x-4 py-2">
            <a href="tel:+919102637198"
          target="_blank"
          className="text-gray-200 hover:text-[#8673ff] text-lg">
          <IoCall /> </a>

           <a href="mailto:your.saurabhsmp423@gmail.com"
          target="_blank"
          className="text-gray-200 hover:text-[#8673ff] text-lg">
           <SiGmail /> </a>
         
          <a href="https://github.com/Saurabh423-sk"
          target="_blank"
          className="text-gray-200 hover:text-[#8673ff] ">
          <VscGithub />
          </a>

          <a href="https://www.linkedin.com/in/saurabh-kumar2024/"
          target="_blank"
          className="text-gray-200 hover:text-[#8673ff]">
          <FaLinkedin />
          </a>
          </div>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar
