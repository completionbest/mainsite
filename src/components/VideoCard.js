import React, { useState } from 'react';

function VideoCard({ video }) {
  const [showDetails, setShowDetails] = useState(false);
  const [views, setViews] = useState(0);

  const toggleDetails = () => {
    setShowDetails(prev => !prev);
    if (!showDetails) {
      setViews(prev => prev + 1); // Increment views only when expanding
    }
  };

  return (
    <div className="video-card">
      <img
        src={video.thumbnailUrl}
        alt={video.title}
        className="video-thumbnail"
        onClick={toggleDetails}
        style={{ cursor: 'pointer' }}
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
                <a href={`/actors/${actor.name}`} style={{ marginRight: '5px' }}>
                  {actor.name}
                </a>
              </span>
            ))
          ) : 'N/A'}</p>
          <p><strong>Categories:</strong> {Array.isArray(video.categories) && video.categories.length > 0 ? (
            video.categories.map((category, index) => (
              <span key={index}>
                {index > 0 && ', '}
                <a href={`/filter?category=${category.name}`} style={{ marginRight: '5px' }}>
                  {category.name}
                </a>
              </span>
            ))
          ) : 'N/A'}</p>
          <p><strong>Description:</strong> {video.description || 'N/A'}</p>
          <p><strong>Watch:</strong>
            {((video.link1 || video.link2 || video.link3 || video.link4) && (
              <>
                {video.link1 && (
                  <span>
                    <a href={video.link1} target="_blank" rel="noopener noreferrer" style={{ marginRight: '5px' }}>
                      server1
                    </a>
                    {(video.link2 || video.link3 || video.link4) && ', '}
                  </span>
                )}
                {video.link2 && (
                  <span>
                    <a href={video.link2} target="_blank" rel="noopener noreferrer" style={{ marginRight: '5px' }}>
                      server2
                    </a>
                    {(video.link3 || video.link4) && ', '}
                  </span>
                )}
                {video.link3 && (
                  <span>
                    <a href={video.link3} target="_blank" rel="noopener noreferrer" style={{ marginRight: '5px' }}>
                      server3
                    </a>
                    {video.link4 && ', '}
                  </span>
                )}
                {video.link4 && (
                  <span>
                    <a href={video.link4} target="_blank" rel="noopener noreferrer" style={{ marginRight: '5px' }}>
                      server4
                    </a>
                  </span>
                )}
              </>
            )) || 'N/A'}
          </p>
          <p><strong>Views:</strong> {views}</p>
        </div>
      )}
    </div>
  );
}

export default VideoCard;