import { useState } from "react";

const Article = ({ posts = [] }) => {
  const [search, setSearch] = useState("");
  const handleChangeSearch = (event) => {
    console.log(search);
    setSearch(event.target.value);
  };
  const hasil = posts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div>
      Cari artikel : <input type="text" onChange={handleChangeSearch} />
      <br />
      <small>
        Ditemukan {hasil.length} data dengan pencarian kata <b>{search}</b>
      </small>
      {hasil.map((post, index) => {
        return (
          <div key={index}>
            <h3>{post.title}</h3>
            <small>
              {post.author} - Date {post.date}, tags: {post.tags}
            </small>
          </div>
        );
      })}
    </div>
  );
};

export default Article;
