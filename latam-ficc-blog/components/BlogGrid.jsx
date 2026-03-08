const BlogGrid = ({ posts }) => {
  if (!posts || posts.length === 0) {
    return <p style={{ color: 'var(--text-secondary)' }}>No insights available for this category yet.</p>;
  }

  return (
    <div className="blog-grid">
      {posts.map(post => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
};
