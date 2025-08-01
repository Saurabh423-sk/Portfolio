
import Typewriter from "typewriter-effect";

const About = () => {
  return (
    <section
      id="about"
      className="  px-[13vw] lg:px[20vw] font-snas mt-16 md:mt-24 lg:mt-27">
      <div className="  flex  flex-col-reverse md:flex-row justify-between items-center">
        <div className=" md:w-1/2 text-center md:text-left mt-5 md:mt-0">
          <h1 className=" text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          <h2 className=" text-3xl sm:text-4xl md:text-5xl font-bold text-white mb- 4leading-tight ">
            Saurabh Kumar
          </h2>
          <h3 className=" text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight mt-5 flex items-center">
            <span className="mr-2 text-white text-center">I am a</span>
            <span>
              <Typewriter
                options={{
                  strings: ["Full stack Developer", "UI/UX Designer", "Coder"],
                  autoStart: true,
                  loop: true,
                }}
              />
            </span>
          </h3>
          <p className="text-white text-left">
            Recent BCA graduate with hands-on experience in developing Full-Stack Web applications using ReactJS, TailwindCSS, Python, FastAPI,
 and MySQL. Skilled in FastAPI development, frontend UI/UX design, and backend business logic. Currently pursuing a Full-Stack
 development internship, contributing to production- level applications. Eager to bring strong problem-solving abilities and a learning
 mindset to dynamic Software teams. 
          </p>

           <a
  href="https://drive.google.com/file/d/1e5aPCSjZ2jXlwKhWW6MxlFRhZ0BScBpP/view?usp=sharing"
  target="_blank"
  className="inline-block text-white py-2 px-7 rounded-full mt-9 text-lg font-bold transition duration-300 hover:scale-105"
  style={{
    background: 'linear-gradient( #8245ec, #a855f7)',
    
  }}
>
 Download CV
</a>


        </div>

        <div className=" w-[220px] h-[220px] md:w-[340px] md:h-[340px] p-2">
  <div className=" w-full h-full rounded-full overflow-hidden  hover:scale-105  border border-gray-400 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] hover:shadow-[0_0_20px_1px_rgba(130,69,236,0.8)] duration-300">
    <img
      src="/pic.jpeg"
      alt="Profile"
      className="w-full h-full object-cover"
    />
  </div>
</div>

      </div>
    </section>
  );
};

export default About;
