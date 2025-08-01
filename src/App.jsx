import './App.css'
import Navbar from './components/Navbar/Navbar'
import About from './components/About/About'
import Skill from './components/Skill/Skill'
import Experience from './components/Experience/Experience'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import Education from './components/Education/Education'
import Project from './components/Project/Project'
function App() {

  return (
    <div className=' bg-[#25234e]'>
   <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f1a_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f1a_1px,transparent_1px)] bg-[size:10px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] "></div>

    <div className=' relative  py-6 '>
      <Navbar/>
      <About/>
      <Skill/>
      <Experience/>
      <Project/>
      <Education/>
      <Contact/>
      <Footer/>
      
      </div>
    </div>
  )
}

export default App
