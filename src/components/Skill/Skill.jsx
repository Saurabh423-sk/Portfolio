

import cLogo from "../../assets/tech_logo/c.png";
import cppLogo from "../../assets/tech_logo/cpp.png";
import cssLogo from "../../assets/tech_logo/css.png";
import gitLogo from "../../assets/tech_logo/git.png";
import githubLogo from "../../assets/tech_logo/github.png";
import htmlLogo from "../../assets/tech_logo/html.png";
import javascriptLogo from "../../assets/tech_logo/javascript.png";
import mysqlLogo from "../../assets/tech_logo/mysql.png";
import netlifyLogo from "../../assets/tech_logo/netlify.png";
import pythonLogo from "../../assets/tech_logo/python.png";
import reactjsLogo from "../../assets/tech_logo/reactjs.png";
import reduxLogo from "../../assets/tech_logo/redux.png";
import tailwindcssLogo from "../../assets/tech_logo/tailwindcss.png";
import vercelLogo from "../../assets/tech_logo/vercel.png";
import vscodeLogo from "../../assets/tech_logo/vscode.png";
import djangoLogo from "../../assets/tech_logo/django.png";
import fastapiLogo from "../../assets/tech_logo/fastapi.png";

const skillinfo = [
  {
    title:'Frontend',
    skills:[
      {name:'HTML',logo:htmlLogo},
      {name:'CSS',logo:cssLogo},
      {name:'JavaScript',logo:javascriptLogo},
      {name:'React JS',logo:reactjsLogo},
      {name:'Redux',logo:reduxLogo},
      {name:'TailwindCSS',logo:tailwindcssLogo},
      
    ]
  },
  {
    title:'Backend',
    skills:[
      {name:'Python',logo:pythonLogo},
      {name:'Django',logo:djangoLogo},
      {name:'FastAPI',logo:fastapiLogo},
      {name:'MySQL',logo:mysqlLogo}
    ]
  },
  {
    title:'Languages',
    skills:[
      {name:'C',logo:cLogo},
      {name:'C++',logo:cppLogo},
      {name:'JavaScript',logo:javascriptLogo},
      {name:'Python',logo:pythonLogo},
    
    ]
  },
  {
    title:'Tools',
    skills:[
      {name:'Git',logo:gitLogo},
      {name:'Github',logo:githubLogo},
      {name:'VS Code',logo:vscodeLogo},
      {name:'Netlify',logo:netlifyLogo},
      {name:'Vercel',logo:vercelLogo},
    ]
  }
]


const Skill = () => {
  return (
    <section
      id="skills"
      className=" px-[13vw] lg:px[20vw] font-sans mt-10 md:mt-13 lg:mt-15"
    >
      <div className="flex flex-col justify-center items-center ">
        <h2 className=" text-center text-white text-3xl  font-bold ">
          SKILLS
        </h2>
          <div className=" border-2 border-[#9055ef] w-18 mt-1"> </div>
        <p className="text-gray-200 mt-4 text-lg font-semibold text-center">
          A collection of my technical skills and exepertise hond through
          various projects and experience
        </p>
      </div>
      <div className=" flex flex-wrap gap-1 lg:gap-5 pt-10 justify-between">
        {skillinfo.map((item) => (
          <div
            className=" bg-gray-800 backdrop-blur-md px-6 sm:px-10  py-8 sm:py-8 mb-10 w-full sm:w-[48%] rounded-2xl border border-white shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
            key={item.title}
          >
            <h3 className="text-gray-300 text-2xl sm:text-3xl font-semibold mb-5 text-center">
              {item.title}
            </h3>

            <div className="flex flex-wrap gap-4 justify-center">
              {item.skills.map((skil) => (
                <div
                  key={skil.name}
                  className="flex items-center gap-2 bg-[#1f1f1f] px-4 py-2 rounded-md shadow-sm"
                >
                  <img src={skil.logo} alt={skil.name} className="w-6 h-6" />
                  <span className="text-white">{skil.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skill
