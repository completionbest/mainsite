import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function VideoCard({ video, onDeleteSuccess }) {
  const [showDetails, setShowDetails] = useState(false);
  const [views, setViews] = useState(0);

  const toggleDetails = () => {
    setShowDetails(prev => !prev);
    if (!showDetails) {
      setViews(prev => prev + 1);
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${video.title}"?`)) {
      axios.delete(`http://localhost:8080/api/videos/${video.id}`)
        .then(() => {
          alert('Video deleted successfully!');
          if (onDeleteSuccess) {
            onDeleteSuccess();
          }
        })
        .catch(err => {
          console.error('Error deleting video:', err);
          alert('Failed to delete video.');
        });
    }
  };

  return (
    <div className="video-card">
      <img
        src={video.thumbnailUrl}
        alt={video.title}
        className="video-thumbnail"
        onClick={toggleDetails}
      />
      <div className="card-content">
        <h3 onClick={toggleDetails} style={{ cursor: 'pointer' }}>
          {video.title}
        </h3>
        <button onClick={toggleDetails} className="show-more-btn">
          more info &gt;&gt;
        </button>
      </div>
      {showDetails && (
        <div className="video-details">
          <p><strong>Actors:</strong> {Array.isArray(video.actors) && video.actors.length > 0 ? (
            video.actors.map((actor, index) => (
              <span key={index}>
                {index > 0 && ', '}
                <a href={`/filter?actorId=${actor.id}`}>{actor.name}</a>
              </span>
            ))
          ) : 'N/A'}</p>
          <p><strong>Categories:</strong> {Array.isArray(video.categories) && video.categories.length > 0 ? (
            video.categories.map((category, index) => (
              <span key={index}>
                {index > 0 && ', '}
                <a href={`/filter?category=${category.name}`}>{category.name}</a>
              </span>
            ))
          ) : 'N/A'}</p>
          <p><strong>Description:</strong> {video.description || 'N/A'}</p>
          <p><strong>Watch:</strong>
            {((video.link1 || video.link2 || video.link3 || video.link4) && (
              <>
                {video.link1 && <span><a href={video.link1} target="_blank" rel="noopener noreferrer">server1</a>{' '}</span>}
                {video.link2 && <span><a href={video.link2} target="_blank" rel="noopener noreferrer">server2</a>{' '}</span>}
                {video.link3 && <span><a href={video.link3} target="_blank" rel="noopener noreferrer">server3</a>{' '}</span>}
                {video.link4 && <span><a href={video.link4} target="_blank" rel="noopener noreferrer">server4</a></span>}
              </>
            )) || 'N/A'}
          </p>
          <p><strong>Views:</strong> {views}</p>
          
          <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
            <Link to={`/edit-video/${video.id}`} className="primary-btn" style={{padding: '8px 16px'}}>
              Edit
            </Link>
            <button onClick={handleDelete} className="primary-btn" style={{backgroundColor: '#dc3545', padding: '8px 16px', border: 'none'}}>
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default VideoCard;