import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import B2B from './components/B2B';
import Collabs from './components/Collabs';
import ArtisanDashboard from './components/ArtisanDashboard';
import Blogs from './components/Blogs';
import Shop from './components/Shop';


function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/b2b" element={<B2B/>} />
        <Route path="/shop" element={<Shop/>} />
        <Route path="/collabs" element={<Collabs />} />
        <Route path="/dashboard" element={<ArtisanDashboard />} />
        <Route path="/blogs" element={<Blogs />} />
      </Routes>
    </>
  );
}

export default App;
