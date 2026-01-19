import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home/Home.jsx";
import DetailBlog from "./pages/DetailBlog/DetailBlog.jsx";
import About from "./pages/About/About.jsx";
import Blogs from "./pages/Blogs/Blogs.jsx";
import ErrorPage from "./componets/ErrorPage/ErrorPage.jsx";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Blogs />} />
        <Route path="/posts/detail" element={<DetailBlog />} />
        <Route path="/about" element={<About />} />
        
        {/* kalau mau menghandle user jahil buat route path baru dengan tanda(*) atau yang paling baik buat rrorPage*/}
        {/* <Route path="*" element={<h1>Halaman tidak ada</h1>} /> */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </>
  );
};

export default App;
