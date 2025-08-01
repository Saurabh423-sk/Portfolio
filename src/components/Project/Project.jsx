import React, { useState } from "react";
import askclone from '../../assets/ask.jpg'
import portfolio from '../../assets/portfolio.png'

 const projects = [
    {
      id: 0,
      title: "Askzenix Clone",
      description:
        "I have developed a fully functional full-stack clone of the AskZenix website using modern technologies like ReactJS, TailwindCSS, FastAPI, and MySQL. The frontend replicates the design and responsiveness of the original AskZenix website, while the backend is built using FastAPI with RESTful APIs connected to a MySQL database.The project includes dynamic routing, reusable UI components, form handling, data fetching, and admin-controlled content via API integration. This clone gave me hands-on experience with real-world frontend-to-backend communication, component architecture, API design, and database management.",
      image: askclone,
      tags: ['HTML', 'ReactJS', 'JavaScript', 'TailwindCSS', 'FastAPI', 'MySQL'],
      github: "https://github.com/Saurabh423-sk/AskZenix-Clone",
      // webapp: "https://githubprofiledetective.netlify.app/",
    },
    {
      id: 1,
      title: "My Portfolio",
      description:
        "I have developed a fully responsive and modern portfolio website using React JS, TailwindCSS, JavaScript, and HTML. The website showcases my technical skills, projects, and experience in a clean and user-friendly layout. I used React components to structure the site efficiently and TailwindCSS to design responsive and fast-loading UI without writing custom CSS. The portfolio includes animated sections, a project gallery, and contact form functionality.",
      image: portfolio,
      tags: [ "HTML","JavaScript","React JS","TailwindCSS"],
      // github: "https://github.com/Saurabh423-sk/AskZenix-Clone",
      // webapp: "https://csprep.netlify.app/",
    }
   
  ];  

const Project = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="project"
      className=" px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative  "
    >
      
      <div className="text-center mb-10  flex flex-col items-center">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="border-2 border-[#9055ef] w-35 mt-1"> </div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      
      <div className=" mb-10  flex flex-col md:flex md:flex-row  gap-12 flex-cols-1 md:flex-cols-2 lg:flex-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="border  md:w-1/2 border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="p-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-gray-500 mb-4 pt-4 line-clamp-3">
                {project.description}
              </p>
              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
          <div className="bg-gray-900 rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative">
            <div className="flex justify-end p-4">
              <button
                onClick={handleCloseModal}
                className="text-white text-3xl font-bold hover:text-purple-500"
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col">
              <div className="w-full flex justify-center bg-gray-900 px-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="lg:w-full w-[95%] object-contain rounded-xl shadow-2xl"
                />
              </div>
              <div className="lg:p-8 p-6">
                <h3 className="lg:text-3xl font-bold text-white mb-4 text-md">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-400 mb-6 lg:text-base text-xs">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-400 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Code
                  </a>
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-purple-600 hover:bg-purple-800 text-white lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Project;
