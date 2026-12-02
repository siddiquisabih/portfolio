import "./index.css";
import "./App.css";

import { Hero, About, Skills, Experience, Projects, Contact, Footer, Navbar, } from "./components/index"

function App() {

  return (
    <>

      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />

    </>
  )
}

export default App
