import "./BlogCard.css";

function BlogCard({ post }) {
  return (
    <article className={`blog-card ${post.featured ? "blog-card-featured" : ""}`} id={`blog-card-${post.id}`}>
      <div className="card-image-wrapper">
        <img src={post.image} alt={post.title} className="card-image" loading="lazy" />
        <div className="card-image-overlay"></div>
        <span className="card-category">{post.category}</span>
        {post.featured && <span className="card-featured-badge">★ Featured</span>}
      </div>
      <div className="card-content">
        <div className="card-meta">
          <div className="card-author">
            <div className="author-avatar">{post.avatar}</div>
            <span className="author-name">{post.author}</span>
          </div>
          <span className="card-dot">·</span>
          <span className="card-date">{post.date}</span>
        </div>
        <h2 className="card-title">{post.title}</h2>
        <p className="card-excerpt">{post.excerpt}</p>
        <div className="card-footer">
          <div className="card-tags">
            {post.tags.map((tag) => (
              <span className="card-tag" key={tag}>{tag}</span>
            ))}
          </div>
          <span className="card-read-time">⏱ {post.readTime}</span>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;
