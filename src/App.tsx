import './App.css'
import Hero from './components/Hero'
import SVGDemo from './components/SVGDemo'
import CSSDesignDemo from './components/CSSDesignDemo'
import ChartDemo from './components/ChartDemo'
import VisualizationDemo from './components/VisualizationDemo'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <nav className="nav">
        <div className="nav-inner">
          <span className="nav-logo">Visual Studio</span>
          <ul className="nav-links">
            <li><a href="#svg">SVG</a></li>
            <li><a href="#css">CSS</a></li>
            <li><a href="#charts">Charts</a></li>
            <li><a href="#visualizations">Interactive</a></li>
          </ul>
        </div>
      </nav>

      <Hero />
      <SVGDemo />
      <CSSDesignDemo />
      <ChartDemo />
      <VisualizationDemo />
      <Footer />
    </div>
  )
}

export default App
