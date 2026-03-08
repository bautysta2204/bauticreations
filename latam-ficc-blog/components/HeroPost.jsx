const HeroPost = ({ post }) => {
  if (!post) return null;
  
  return (
    <article className="hero-post">
      <div className="card-image-wrapper">
        <img src={post.image} alt={post.title} className="hero-image" />
      </div>
      
      <div className="hero-content">
        <span className="tag">{post.category}</span>
        <h2 className="hero-title">{post.title}</h2>
        <p className="hero-excerpt">{post.excerpt}</p>
        
        <div className="meta">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.readTime}</span>
        </div>
      </div>
    </article>
  );
};
