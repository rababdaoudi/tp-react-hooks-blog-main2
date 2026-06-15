import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import './App.css';
import PostList from './components/PostList';
import PostSearch from './components/PostSearch';
import ThemeToggle from './components/ThemeToggle';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import useLocalStorage from './hooks/useLocalStorage';

// Hook personnalisé pour les posts avec chargement infini
const usePostsWithInfiniteScroll = (searchTerm = '', limit = 10) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [total, setTotal] = useState(0);

  // Reset quand searchTerm change
  useEffect(() => {
    setPosts([]);
    setPage(1);
    setHasMore(true);
    setError(null);
    setTotal(0);
  }, [searchTerm]);

  // Charger les posts
  const loadMore = useCallback(async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    
    try {
      const skip = (page - 1) * limit;
      let url;
      
      if (searchTerm) {
        url = `https://dummyjson.com/posts/search?q=${encodeURIComponent(searchTerm)}&limit=${limit}&skip=${skip}`;
      } else {
        url = `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`;
      }
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.posts && data.posts.length > 0) {
        setPosts(prev => [...prev, ...data.posts]);
        setTotal(data.total || 0);
        setHasMore(skip + data.posts.length < (data.total || 0));
        setPage(prev => prev + 1);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, limit, page, loading, hasMore]);

  // Premier chargement
  useEffect(() => {
    loadMore();
  }, []);

  return { posts, loading, error, hasMore, loadMore, total };
};

// Composant principal
const BlogApp = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [viewMode, setViewMode] = useLocalStorage('viewMode', 'grid');
  const [allLoadedPosts, setAllLoadedPosts] = useState([]);
  
  const { posts, loading, error, hasMore, loadMore, total } = usePostsWithInfiniteScroll(searchTerm, 12);
  const { theme } = useTheme();
  
  const observerRef = useRef();

  // Accumuler les posts chargés
  useEffect(() => {
    if (posts.length > 0) {
      setAllLoadedPosts(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const newPosts = posts.filter(p => !existingIds.has(p.id));
        return [...prev, ...newPosts];
      });
    }
  }, [posts]);

  // Reset quand search change
  useEffect(() => {
    setAllLoadedPosts([]);
    setSelectedTag('');
  }, [searchTerm]);

  // Intersection Observer pour chargement infini
  useEffect(() => {
    const currentObserverRef = observerRef.current;
    
    if (loading) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading && !selectedTag && !searchTerm) {
          loadMore();
        }
      },
      { threshold: 0.1, rootMargin: '100px' }
    );
    
    if (currentObserverRef) {
      observer.observe(currentObserverRef);
    }
    
    return () => {
      if (currentObserverRef) {
        observer.unobserve(currentObserverRef);
      }
    };
  }, [loading, hasMore, loadMore, selectedTag, searchTerm]);

  // Tags uniques
  const allTags = useMemo(() => {
    const tagsSet = new Set();
    allLoadedPosts.forEach(post => {
      if (post.tags && Array.isArray(post.tags)) {
        post.tags.forEach(tag => tagsSet.add(tag));
      }
    });
    return Array.from(tagsSet).sort();
  }, [allLoadedPosts]);

  // Filtrage par tag
  const filteredPosts = useMemo(() => {
    if (!selectedTag) return allLoadedPosts;
    return allLoadedPosts.filter(post => 
      post.tags && post.tags.includes(selectedTag)
    );
  }, [allLoadedPosts, selectedTag]);

  const handleSearchChange = useCallback((term) => {
    setSearchTerm(term);
    setSelectedTag('');
  }, []);

  const toggleViewMode = useCallback(() => {
    setViewMode(prev => prev === 'grid' ? 'list' : 'grid');
  }, [setViewMode]);

  const handleTagFilter = useCallback((tag) => {
    setSelectedTag(prev => prev === tag ? '' : tag);
  }, []);

  const stats = useMemo(() => {
    const totalPosts = filteredPosts.length;
    const totalLikes = filteredPosts.reduce((sum, post) => sum + (post.reactions?.likes || 0), 0);
    return { totalPosts, totalLikes };
  }, [filteredPosts]);

  return (
    <div className="container py-4" style={{
      minHeight: '100vh',
      transition: 'all 0.3s ease'
    }}>
      <header className="pb-3 mb-4 border-bottom">
        <div className="d-flex justify-content-between align-items-center flex-wrap">
          <div>
            <h1 className="display-5 fw-bold">Blog</h1>
            {filteredPosts.length > 0 && (
              <p className="text-muted small">
                📊 {stats.totalPosts} articles | ❤️ {stats.totalLikes} likes
              </p>
            )}
          </div>
          <div className="d-flex gap-2 mt-2 mt-sm-0">
            <button 
              className="btn btn-outline-secondary"
              onClick={toggleViewMode}
            >
              {viewMode === 'grid' ? '📋 Vue Liste' : '🔲 Vue Grille'}
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      
      <main>
        <PostSearch onSearch={handleSearchChange} />
        
        {/* Filtrage par tags */}
        {allTags.length > 0 && !searchTerm && (
          <div className="mb-4">
            <label className="form-label fw-bold">🏷️ Filtrer par tag :</label>
            <div className="d-flex flex-wrap gap-2">
              <button
                className={`btn btn-sm ${!selectedTag ? 'btn-primary' : 'btn-outline-secondary'}`}
                onClick={() => setSelectedTag('')}
              >
                Tous ({allLoadedPosts.length})
              </button>
              {allTags.slice(0, 12).map(tag => {
                const count = allLoadedPosts.filter(p => p.tags?.includes(tag)).length;
                return (
                  <button
                    key={tag}
                    className={`btn btn-sm ${selectedTag === tag ? 'btn-primary' : 'btn-outline-secondary'}`}
                    onClick={() => handleTagFilter(tag)}
                  >
                    {tag} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        )}
        
        {error && (
          <div className="alert alert-danger" role="alert">
            <strong>Erreur !</strong> {error}
          </div>
        )}
        
        <PostList 
          posts={filteredPosts} 
          loading={loading} 
          error={error}
          viewMode={viewMode}
        />
        
        {/* Élément observé pour chargement infini */}
        {hasMore && !selectedTag && !searchTerm && (
          <div ref={observerRef} className="text-center my-4">
            {loading ? (
              <>
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Chargement...</span>
                </div>
                <p className="text-muted mt-2">Chargement des articles...</p>
              </>
            ) : (
              <p className="text-muted">Scrollez pour charger plus...</p>
            )}
          </div>
        )}
        
        {!hasMore && allLoadedPosts.length > 0 && !selectedTag && !searchTerm && (
          <div className="text-center text-muted my-4">
            <p>✨ Vous avez atteint la fin des {total} articles ✨</p>
          </div>
        )}
        
        {!loading && filteredPosts.length === 0 && allLoadedPosts.length > 0 && selectedTag && (
          <div className="alert alert-info my-3">
            Aucun article trouvé avec le tag "{selectedTag}".
          </div>
        )}
      </main>
      
      <footer className="pt-3 mt-4 text-center border-top">
        <p>
          TP React Hooks - Blog &middot; {new Date().getFullYear()} &middot;
          Thème: {theme === 'light' ? '☀️ Clair' : '🌙 Sombre'}
        </p>
      </footer>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <BlogApp />
    </ThemeProvider>
  );
}

export default App;