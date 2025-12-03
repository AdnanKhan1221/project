import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3000/blogs/${id}`).then((res) => {
      setBlog(res.data);
    });
  }, [id]);

  if (!blog) return <h2>Loading...</h2>;

  return (
    <div style={{ width: "600px", margin: "auto" }}>
      <h2>{blog.title}</h2>
      <p><b>Category:</b> {blog.category}</p>
      <p><b>Blogger:</b> {blog.blogger_name}</p>
      <img src={blog.image} alt="" width="400" />
      <p style={{ marginTop: "20px" }}>{blog.description}</p>
    </div>
  );
};

export default BlogDetails;
