import React from "react";
import "./Blog.css";

const blogData = [
  {
    id: 1,
    title: "How AI is Transforming Businesses",
    description:
      "Artificial Intelligence is changing how businesses operate, from automation to decision-making.",
    date: "Aug 10, 2026",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995", // AI
  },
  {
    id: 2,
    title: "Why Modern Web Development Matters",
    description:
      "Learn why modern frameworks like React are essential for scalable and fast applications.",
    date: "Aug 05, 2026",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d", // Web
  },
  {
    id: 3,
    title: "Cloud Computing: The Future",
    description:
      "Cloud platforms help businesses scale faster with security and flexibility.",
    date: "Jul 28, 2026",
    image:
      "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7", // Cloud
  },
];


const Blog = () => {
  return (
    <section className="blog-page">

      {/* Blog Header */}
      <div className="blog-hero">
        <div className="container text-center">
          <h1>Our Blog</h1>
          <p>Insights, updates, and technology trends</p>
        </div>
      </div>

      {/* Blog List */}
      <div className="container py-5">
        <div className="row">

         {blogData.map((blog) => (
  <div className="col-md-4 mb-4" key={blog.id}>
    <div className="blog-card">

      {/* Image */}
      <img
        src={blog.image}
        alt={blog.title}
        className="blog-card-img"
      />

      {/* Content */}
      <div className="blog-content">
        <p className="blog-date">{blog.date}</p>
        <h4>{blog.title}</h4>
        <p>{blog.description}</p>
        <button className="btn btn-outline-primary btn-sm">
          Read More
        </button>
      </div>

    </div>
  </div>
))}


        </div>
      </div>

    </section>
  );
};

export default Blog;
