import React, { useState } from "react";

const getStoredBlogs = () => {
  try {
    return JSON.parse(localStorage.getItem("blogs")) || [];
  } catch {
    return [];
  }
};

const BlogForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !summary) return;
    onAdd({ title, summary, image });
    setTitle("");
    setSummary("");
    setImage("");
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Summary"
        value={summary}
        onChange={e => setSummary(e.target.value)}
        required
      />
      <input
        type="url"
        placeholder="Image URL (optional)"
        value={image}
        onChange={e => setImage(e.target.value)}
      />
      <button type="submit">Add Blog</button>
    </form>
  );
};

const BlogManager = () => {
  const [blogs, setBlogs] = useState(getStoredBlogs());

  const handleAdd = (blog) => {
    const updated = [blog, ...blogs];
    setBlogs(updated);
    localStorage.setItem("blogs", JSON.stringify(updated));
  };

  return (
    <section className="page-section">
      <h2>Add a Blog</h2>
      <BlogForm onAdd={handleAdd} />
      <h2>All Blogs</h2>
      <div className="blog-posts">
        {blogs.length === 0 && <p>No blogs yet. Add one above!</p>}
        {blogs.map((blog, idx) => (
          <article key={idx}>
            {blog.image && <img src={blog.image} alt={blog.title} />}
            <div className="post-content">
              <h2>{blog.title}</h2>
              <p className="summary">{blog.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BlogManager;
