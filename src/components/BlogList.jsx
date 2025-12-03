import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3000/blogs").then((res) => {
      setBlogs(res.data);
    });
  }, []);

  const filteredBlogs = filter
    ? blogs.filter((b) => b.category === filter)
    : blogs;

  return (
    <div>
      <h2>Blog List</h2>

      <label>Filter by Category: </label>
      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="Entertainment">Entertainment</option>
        <option value="Technology">Technology</option>
        <option value="Sports">Sports</option>
        <option value="Business">Business</option>
        <option value="Health">Health</option>
        <option value="Science">Science</option>
      </select>

      <div style={{ marginTop: "20px" }}>
        {filteredBlogs.map((blog) => (
          <div
            key={blog.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px"
            }}
          >
            <h3>{blog.title}</h3>
            <p><b>Category:</b> {blog.category}</p>
            <p><b>Blogger:</b> {blog.blogger_name}</p>
            <img src={blog.image} alt="" width="200" />
            <br /><br />
            <Link to={`/blog/${blog.id}`}>Read More…</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogList;
