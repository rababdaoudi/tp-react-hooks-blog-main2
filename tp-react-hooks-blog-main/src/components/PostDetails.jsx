import React, { useState, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';  // ← Zid had l'import

const PostDetails = ({ postId, onClose }) => {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPostDetails = async () => {
      setLoading(true);
      try {
        const response = await fetch(`https://dummyjson.com/posts/${postId}`);
        if (!response.ok) throw new Error('Failed to fetch post details');
        const data = await response.json();
        setPost(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (postId) {
      fetchPostDetails();
    }
  }, [postId]);

  if (loading) return <LoadingSpinner message="Chargement des détails..." />;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!post) return null;

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{post.title}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p className="lead">{post.body}</p>
            <hr />
            <div className="mb-3">
              <strong>Tags :</strong>
              {post.tags && post.tags.map((tag, idx) => (
                <span key={idx} className="badge bg-secondary me-1 ms-1">{tag}</span>
              ))}
            </div>
            <div className="row">
              <div className="col-md-6">
                <strong>👍 Likes :</strong> {post.reactions?.likes || 0}
              </div>
              <div className="col-md-6">
                <strong>👎 Dislikes :</strong> {post.reactions?.dislikes || 0}
              </div>
            </div>
            <div className="mt-3">
              <strong>🆔 User ID :</strong> {post.userId}
            </div>
            <div className="mt-3">
              <strong>📅 Post ID :</strong> {post.id}
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetails;