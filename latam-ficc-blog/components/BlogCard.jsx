const BlogCard = ({ post }) => {
  return (
    <article className="blog-card">
      <div className="card-image-wrapper">
        <img src={post.image} alt={post.title} />
      </div>
      
      <div className="card-content">
        <span className="tag">{post.category}</span>
        <h3 className="card-title">{post.title}</h3>
        <p className="card-excerpt">{post.excerpt}</p>
        
        <div className="meta">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </article>
  );
};
