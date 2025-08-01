
import BRABU from '../../assets/brabu.webp'
import bseb from '../../assets/bseb.webp'

 const education = [
    {
      id: 0,
      img: BRABU,
      school: "BRAB University, Muzaffarpur, Bihar",
      date: "Jun 2021 - Jun 2024 ",
      grade: "75.5%",
      desc: "I completed my Bachelor's degree in Computer Applications (BCA) from BRAB University, Muzaffarpur, Bihar. Throughout my studies, I was immersed in a variety of subjects that deepened my understanding of computing and technology. From exploring Data Structures and Algorithms to diving into Web Development and Database Management Systems, I gained practical insights into the world of software development. My time at BRAB University allowed me to work on projects that applied theoretical concepts to real-world problems.",
      degree: "Bachelor of Computer Applications - BCA",
    },
    {
      id: 1,
      img: bseb,
      school: " S.R.K.G College, Sitamarhi, Bihar",
      date: " Mar 2019 - Apr 2021 ",
      grade: "65.8%",
      desc: "I completed my class 12th education from S.R.K.G College, Sitamarhi, Bihar, under the Bihar board, where I studied Physics, Chemistry, Mathematics and Computer.",
      degree: "BSEB(XII)",
    },
    {
      id: 2,
      img: bseb,
      school: " Sitamarhi High School Dumra, Sitamarhi, Bihar",
      date: "Apr 2018 - Feb 2019",
      grade: "82%",
      desc: "I completed my class 10th education from Sitamarhi High School Dumra, Sitamarhi, Bihar, under the Bihar board, where I studied Science with Computer.",
      degree: "BSEB(X)",
    },
    
  ];

const Education = () => {
  return (
    <section
      id="education"
      className=" px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      
      <div className="text-center mb-10 flex flex-col items-center">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="border-2 border-[#9055ef] w-40 mt-1"> </div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of learning and development. Here are the details of my academic background
        </p>
      </div>

      <div className="relative">
       
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white h-full hidden md:flex"></div>

        
        {education.map((edu, index) => (
          <div
            key={edu.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
            }`}
          >
          

        
            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl  border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ${
                index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
              } sm:ml-44 sm:mr-44 ml-8 transform transition-transform duration-300 hover:scale-105`}
            >
              
              <div className="flex items-center space-x-6">
                
                <div className=" w-22 bg-white rounded-full overflow-hidden">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-cover"
                  />
                </div>

                
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-xl font-semibold text-white">
                      {edu.degree}
                    </h3>
                    <h4 className="text-md sm:text-sm text-gray-300">
                      {edu.school}
                    </h4>
                  </div>
                 
                  <p className="text-sm text-gray-500 mt-2">{edu.date}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400 font-bold">Grade: {edu.grade}</p>
              <p className="mt-4 text-gray-400">{edu.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
