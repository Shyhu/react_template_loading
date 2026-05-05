import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Index from './components/index';
import About from './components/about';
import Blog from './components/blog';
import Contact from './components/contact';
import Product from './components/product';
import SinglePost from './components/singlepost';

import './assets/css/style.css';
import './assets/css/mobile.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product" element={<Product />} />
        <Route path="/singlepost" element={<SinglePost />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;