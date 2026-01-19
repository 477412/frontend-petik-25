import React from "react";
import Article from "../../componets/Article/Article.jsx";
import posts from "../../posts.json";
import Navbar from "../../componets/Navbar/Navbar.jsx";

const Blogs = () => {
  return (
    <div>
      <Navbar />
      <h1>Daftar Artikel</h1>
      <Article posts={posts} />
    </div>
  );
};

export default Blogs;
