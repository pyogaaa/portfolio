import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import SocialSidebar from "./components/layout/SocialSidebar";
import ScrollToHash from "./components/layout/ScrollToHash";
import Preloader from "./components/layout/Preloader";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import Achievements from "./components/sections/Achievements";
import Contact from "./components/sections/Contact";

function App() {
    return (
        <div>
            <Preloader />

            <SocialSidebar />
            <ScrollToHash />
            <Navbar />
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Achievements />
            <Contact />
            <Footer />
        </div>
    );
}

export default App;