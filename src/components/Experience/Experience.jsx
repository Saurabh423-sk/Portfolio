import askLogo from "../../assets/zenix-logo.webp";

const experiences = [
  {
    id: 0,
    img: askLogo,
    role: "Fullstack Intern",
    company: "Askzenix Technologies Pvt,Ltd ",
    date: "April 2025 - Present",
    desc: "Worked as a Full Stack Developer Intern, developing end-to-end web applications using React JS, Tailwind CSS, and FastAPI. Designed and implemented responsive user interfaces with HTML, CSS, and JavaScript, ensuring mobile-friendly and accessible designs. On the backend, built RESTful APIs using FastAPI and managed database interactions with MySQL. Used Python for backend logic and data processing.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "Redux",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "MySQL",
     
    ]
  }
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="px-[13vw] lg:px[20vw] font-sans mt-3"
    >
      <div className="flex flex-col justify-center items-center">
        <h2 className="text-center text-white text-3xl font-bold">EXPERIENCE</h2>
        <div className="border-2 border-[#9055ef] w-30 mt-1"> </div>
        <p className="text-gray-200 mt-4 text-lg font-semibold text-center">
          A collection of my technical skills and expertise honed through various projects and experiences
        </p>
      </div>

      <div className="relative mt-8">

        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`flex flex-col sm:flex-row items-center mb-8 ${index % 2 === 0 ? "sm:justify-center" : "sm:justify-start"}`}
          >
            

            <div
              className={`w-full sm:max-w-md p-3 sm:p-7  rounded-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ${
                index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
              } transform transition-transform duration-300 hover:scale-105`}
            >
              <div className="flex items-center space-x-6">
                <div className="w-35 bg-white rounded-md overflow-hidden">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white">
                      {experience.role}
                    </h3>
                    <h4 className="text-md sm:text-sm text-gray-300">
                      {experience.company}
                    </h4>
                  </div>
                  <p className="text-sm text-gray-500 mt-2">{experience.date}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400">{experience.desc}</p>
              <div className="mt-4">
                <h5 className="font-medium text-white">Skills:</h5>
                <ul className="flex flex-wrap mt-2">
                  {experience.skills.map((skill, index) => (
                    <li
                      key={index}
                      className="bg-[#8245ec] text-gray-300 px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
