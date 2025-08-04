import React from "react";
import "./BlogPosts.css";

const posts = [
  {
    title: "Exploring the Lake",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    summary: "A journey through the serene waters and beautiful landscapes."
  },
  {
    title: "Into the Woods",
    image: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
    summary: "Discover the secrets hidden within the lush green forests."
  },
  {
    title: "Desert Dreams",
    image: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
    summary: "Experience the vastness and beauty of the desert."
  }
];

const BlogPosts = () => (
  <section className="blog-posts">
    {posts.map((post, idx) => (
      <article key={idx}>
        <img src={post.image} alt={post.title} />
        <div className="post-content">
          <h2>{post.title}</h2>
          <p className="summary">{post.summary} <a href="#">Read more &rarr;</a></p>
        </div>
      </article>
    ))}
  </section>
);

export default BlogPosts;
