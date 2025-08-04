import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import BlogPosts from './components/BlogPosts';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import About from './components/About';
import Contact from './components/Contact';
import BlogManager from './components/BlogManager';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Header />
      <Hero />
      <div className="container main-layout">
        <main>
          <Routes>
            <Route path="/" element={<BlogPosts />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blogs" element={<BlogManager />} />
          </Routes>
        </main>
        <Sidebar />
      </div>
      <Footer />
    </Router>
  );
}

export default App;
