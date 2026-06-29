import './App.css'
import Navbar    from './components/Navbar'
import Hero      from './components/Hero'
import About     from './components/About'
import Skills    from './components/Skills'
import Projects  from './components/Projects'
import Education from './components/Education'
import CVUpload  from './components/CVUpload'
import Contact   from './components/Contact'
import Footer    from './components/Footer'

const portfolioData = {
  name: 'Sampson Emmanuel Ubong-Abasi',

  title: 'Student | Computer Scientist, Frontend Developer & UI Designer',

  bio: 'Student UI/UX designer crafting intuitive, accessible digital experiences in Figma. Solving complex problems through simple, empathy-driven solutions.',

  email: 'emmasamboi01@gmail.com',

  phone: '+234 706 891 5728',

  location: 'Atlantis II, Lekki, Lagos',

  github: 'https://github.com/Dukedabotdev01',

  linkedin: 'https://linkedin.com/in/emmanuel-sampson-67890b345',
}


function App() {
  return (
    <div className="app">
      <Navbar ownerName={portfolioData.name} />
      <Hero
        name={portfolioData.name}
        title={portfolioData.title}
        bio={portfolioData.bio}
      />
      <About
        name={portfolioData.name}
        bio={portfolioData.bio}
        email={portfolioData.email}
        phone={portfolioData.phone}
        location={portfolioData.location}
        github={portfolioData.github}
        linkedin={portfolioData.linkedin}
      />
      <Skills />
      <Projects />
      <Education />
      <CVUpload />
      <Contact />
      <Footer ownerName={portfolioData.name} />
    </div>
  )
}

export default App
