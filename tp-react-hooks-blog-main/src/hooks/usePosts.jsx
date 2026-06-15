import { useState, useEffect } from 'react';

const usePosts = (searchTerm = '') => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadMorePosts = async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    
    try {
      const limit = 10;
      const skip = (page - 1) * limit;
      let url;
      
      if (searchTerm) {
        url = `https://dummyjson.com/posts/search?q=${searchTerm}&limit=${limit}&skip=${skip}`;
      } else {
        url = `https://dummyjson.com/posts?limit=${limit}&skip=${skip}`;
      }
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.posts && data.posts.length > 0) {
        setPosts(prev => [...prev, ...data.posts]);
        setHasMore(data.posts.length === limit);
        setPage(prev => prev + 1);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Reset when search changes
  useEffect(() => {
    setPosts([]);
    setPage(1);
    setHasMore(true);
    loadMorePosts();
  }, [searchTerm]);

  // First load
  useEffect(() => {
    loadMorePosts();
  }, []);

  return { posts, loading, error, hasMore, loadMorePosts };
};

export default usePosts;