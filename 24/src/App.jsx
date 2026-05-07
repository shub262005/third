import { useState, useMemo } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Tag from "./components/Tag";
import BlogCard from "./components/BlogCard";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import blogPosts from "./data/posts";
import "./App.css";

const categories = ["All", "Web Dev", "AI & ML", "React", "Cloud", "Security", "Mobile"];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const matchesSearch =
        searchQuery === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="app">
      <Navbar />
      <HeroSection />

      <main className="main-content" id="blog-listing">
        <div className="section-header">
          <div className="section-header-text">
            <h2 className="section-title">Latest Articles</h2>
            <p className="section-subtitle">
              Explore our curated collection of in-depth articles
            </p>
          </div>
          <div className="search-wrapper">
            <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search articles..."
              className="search-input"
              id="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="filter-bar" id="filter-bar">
          {categories.map((cat) => (
            <Tag
              key={cat}
              label={cat}
              active={activeCategory === cat}
              onClick={() => setActiveCategory(cat)}
            />
          ))}
        </div>

        {filteredPosts.length > 0 ? (
          <div className="blog-grid" id="blog-grid">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="no-results" id="no-results">
            <span className="no-results-icon">🔍</span>
            <h3>No articles found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}
      </main>

      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
