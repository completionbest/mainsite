import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VideoCard from './VideoCard';

function VideoList() {
  const [videos, setVideos] = useState([]);
  const [error, setError] = useState(null);

  // Reusable function to fetch videos
  const fetchVideos = () => {
    axios.get('http://localhost:8080/api/videos')
      .then(response => {
        setVideos(Array.isArray(response.data) ? response.data : []);
      })
      .catch(err => {
        console.error('Error fetching videos:', err);
        setError('Failed to load videos. Check backend connection.');
      });
  };

  // Fetch videos on initial component mount
  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <div className="video-list-container">
      <h2>Video List</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div className="video-list">
        {videos.length > 0 ? (
          videos.map(video => (
            // Pass the fetchVideos function as a prop
            <VideoCard key={video.id} video={video} onDeleteSuccess={fetchVideos} />
          ))
        ) : (
          !error && <p>No videos available.</p>
        )}
      </div>
    </div>
  );
}

export default VideoList;