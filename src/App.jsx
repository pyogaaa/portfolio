
import About from "./components/About";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToHash from "./components/ScrollToHash";
import SocialSidebar from "./components/SocialSidebar";
import Preloader from "./components/Preloader";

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
