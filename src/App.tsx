import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Projects from './components/Projects';
import Blog from './components/Blog';
import Footer from './components/Footer';
import './App.css'; // Just keeping it empty or very generic if needed, we'll keep the import for safety.

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Projects />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

export default App;
