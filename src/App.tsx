import { useState } from 'react'

import "./index.css";
import "./App.css";

import { Hero, About, Skills, Experience, Projects, Contact, Footer, Navbar, } from "./components"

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
