import React, { useState } from "react";
import axios from "axios";

const AddBlog = () => {
  const [formData, setFormData] = useState({
    category: "",
    title: "",
    blogger_name: "",
    image: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.category === "" ||
      formData.title.length < 3 ||
      formData.blogger_name.length < 3 ||
      formData.image === "" ||
      formData.description.length < 3
    ) {
      alert("Please fill all fields correctly!");
      return;
    }

    try {
      await axios.post("http://localhost:5173/blogs", formData);
      alert("Blog Added Successfully!");

      setFormData({
        category: "",
        title: "",
        blogger_name: "",
        image: "",
        description: ""
      });

    } catch (error) {
      console.log("Error:", error);
      alert("Error adding blog! Check console.");
    }
  };

  return (
    <div style={{ width: "500px", margin: "auto" }}>
      <h2>Add New Blog</h2>

      <form onSubmit={handleSubmit}>
        <label>Category:</label>
        <select name="category" value={formData.category} onChange={handleChange}>
          <option value="">Select Category</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Technology">Technology</option>
          <option value="Sports">Sports</option>
          <option value="Business">Business</option>
          <option value="Health">Health</option>
          <option value="Science">Science</option>
        </select>

        <br /><br />

        <label>Title:</label>
        <input type="text" name="title" value={formData.title} onChange={handleChange} />

        <br /><br />

        <label>Blogger Name:</label>
        <input type="text" name="blogger_name" value={formData.blogger_name} onChange={handleChange} />

        <br /><br />

        <label>Image URL:</label>
        <input type="text" name="image" value={formData.image} onChange={handleChange} />

        <br /><br />

        <label>Description:</label>
        <textarea name="description" value={formData.description} onChange={handleChange} />

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddBlog;
