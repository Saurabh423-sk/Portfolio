
import { FaLinkedin } from "react-icons/fa";
import { VscGithub } from "react-icons/vsc";
import { SiGmail } from "react-icons/si";
import { IoCall } from "react-icons/io5";

const Footer = () => {
  
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]">
      <div className="container mx-auto text-center">
        
        <h2 className="text-xl font-semibold text-purple-500">Saurabh Kumar</h2>

        <nav className="flex flex-wrap justify-center space-x-4 sm:space-x-6 mt-4">
          {[
            { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Experience", id: "experience" },
            { name: "Projects", id: "projects" },
            { name: "Education", id: "education" },
          ].map((item, index) => (
            <button
              key={index}
              onClick={() => handleScroll(item.id)}
              className="hover:text-purple-500 text-sm sm:text-base my-1"
            >
              {item.name}
            </button>
          ))}
        </nav>

      
        <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            
            { icon: <IoCall />, link: "tel:+919102637198" },
            { icon: <SiGmail />, link: "mailto:your.saurabhsmp423@gmail.com" },
            { icon: <VscGithub/>, link: "https://github.com/Saurabh423-sk" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/saurabh-kumar2024/" },
            
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
             
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        
        <p className="text-sm text-gray-400 mt-6">
          © 2025 Saurabh Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
