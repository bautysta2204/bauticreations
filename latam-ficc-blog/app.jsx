const App = () => {
  const [activeCategory, setActiveCategory] = React.useState('All');
  
  // Filter posts based on category
  const filteredPosts = activeCategory === 'All' 
    ? mockPosts 
    : mockPosts.filter(post => post.category === activeCategory);

  const heroPost = mockPosts[0]; // Assuming first is always hero for demo
  const gridPosts = filteredPosts.filter(post => post.id !== heroPost.id);

  return (
    <div className="app-container">
      <Header />
      
      <main className="main-content">
        <CategoryNav 
          activeCategory={activeCategory} 
          onSelectCategory={setActiveCategory} 
        />
        
        {activeCategory === 'All' && <HeroPost post={heroPost} />}
        
        <h2 className="section-title">
          {activeCategory === 'All' ? 'Latest Perspectives' : `${activeCategory} Insights`}
        </h2>
        
        <BlogGrid posts={activeCategory === 'All' ? gridPosts : filteredPosts} />
      </main>

      <Footer />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
