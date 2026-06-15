import React, { useState } from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import LoadingSpinner from './LoadingSpinner';
import PostDetails from './PostDetails';

const PostList = ({ posts = [], loading = false, error = null, viewMode = 'grid', hasMore = false, loadMore = () => {} }) => {
  const [selectedPostId, setSelectedPostId] = useState(null);
  const { targetRef, isIntersecting } = useIntersectionObserver({ threshold: 0.1 });

  // Charger plus quand l'utilisateur atteint le bas
  React.useEffect(() => {
    if (isIntersecting && hasMore && !loading) {
      loadMore();
    }
  }, [isIntersecting, hasMore, loading, loadMore]);

  const handlePostClick = (postId) => {
    setSelectedPostId(postId);
  };

  const handleCloseDetails = () => {
    setSelectedPostId(null);
  };

  if (error) {
    return (
      <div className="alert alert-danger my-3" role="alert">
        <strong>Erreur !</strong> {error}
      </div>
    );
  }

  if (posts.length === 0 && !loading) {
    return (
      <div className="alert alert-info my-3" role="alert">
        Aucun article trouvé.
      </div>
    );
  }

  return (
    <>
      <div className={viewMode === 'grid' ? 'row' : 'list-group'}>
        {posts.map((post) => (
          <div 
            key={post.id} 
            className={viewMode === 'grid' ? 'col-md-6 col-lg-4 mb-4' : 'list-group-item mb-2'}
            style={{ cursor: 'pointer' }}
            onClick={() => handlePostClick(post.id)}
          >
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{post.title}</h5>
                <p className="card-text">
                  {post.body.length > 150 
                    ? `${post.body.substring(0, 150)}...` 
                    : post.body}
                </p>
                <div className="mb-2">
                  {post.tags && post.tags.map((tag, index) => (
                    <span key={index} className="badge bg-secondary me-1">
                      {tag}
                    </span>
                  ))}
                </div>
                <small className="text-muted">
                  👍 {post.reactions?.likes || 0} likes &nbsp;|&nbsp;
                  👎 {post.reactions?.dislikes || 0} dislikes
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Élément observé pour le chargement infini */}
      {hasMore && <div ref={targetRef} style={{ height: '20px' }} />}
      
      {/* Loading indicator */}
      {loading && <LoadingSpinner message="Chargement des articles..." />}
      
      {/* Modal des détails */}
      {selectedPostId && (
        <PostDetails postId={selectedPostId} onClose={handleCloseDetails} />
      )}
    </>
  );
};

export default PostList;