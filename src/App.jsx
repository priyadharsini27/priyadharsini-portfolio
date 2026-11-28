
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

import "./App.css";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
function App() {
  return (
    <>
     <ScrollReveal />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills></Skills>
        <Projects></Projects>
        <Services></Services>
        <Contact></Contact>
      </main>
      <Footer></Footer>
    </>
  );
}

export default App;
