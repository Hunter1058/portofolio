import './App.scss';
import Layout from './components/Layout';
import Experience from './components/Experience';
import About from './components/About';
import Projects from './components/Projects';

function App() {
  const pages = { '/experience': <Experience />, '/about': <About />, '/projects': <Projects /> };
  return pages[window.location.pathname] || <Layout />;
}

export default App;
