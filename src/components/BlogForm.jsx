import { useState } from "react";
import axios from "axios";

const BlogForm = () => {
  const [formData, setFormData] = useState({
    category: "Technology",
    title: "",
    blogger_name: "",
    image: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let temp = {};

    if (formData.title.length < 3)
      temp.title = "Title must be at least 3 characters.";

    if (formData.blogger_name.length < 3)
      temp.blogger_name = "Blogger name must be at least 3 characters.";

    if (!formData.image)
      temp.image = "Image URL is required.";

    if (formData.description.length < 3)
      temp.description = "Description must be at least 3 characters.";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    await axios.post("http://localhost:3000/blogs", formData);

    alert("Blog Added Successfully!");

    setFormData({
      category: "Technology",
      title: "",
      blogger_name: "",
      image: "",
      description: "",
    });
  };

  return (
    <div style={styles.wrap}>
      <h2>Add Blog</h2>

      <form onSubmit={handleSubmit} style={styles.form}>

        <label>Category:</label>
        <select name="category" value={formData.category} onChange={handleChange} style={styles.input}>
          <option>Entertainment</option>
          <option>Technology</option>
          <option>Sports</option>
          <option>Business</option>
          <option>Health</option>
          <option>Science</option>
        </select>

        <label>Title:</label>
        <input name="title" value={formData.title} onChange={handleChange} style={styles.input} />
        <small style={styles.error}>{errors.title}</small>

        <label>Blogger Name:</label>
        <input name="blogger_name" value={formData.blogger_name} onChange={handleChange} style={styles.input} />
        <small style={styles.error}>{errors.blogger_name}</small>

        <label>Image URL:</label>
        <input name="image" value={formData.image} onChange={handleChange} style={styles.input} />
        <small style={styles.error}>{errors.image}</small>

        <label>Description:</label>
        <textarea name="description" value={formData.description} onChange={handleChange} style={styles.textarea} />
        <small style={styles.error}>{errors.description}</small>

        <button type="submit" style={styles.btn}>Submit</button>
      </form>
    </div>
  );
};

const styles = {
  wrap: { width: "400px", margin: "auto" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: { padding: "8px" },
  textarea: { padding: "8px", height: "80px" },
  btn: { padding: "10px", background: "blue", color: "#fff", border: "none", cursor: "pointer" },
  error: { color: "red", fontSize: "12px" },
};

export default BlogForm;
