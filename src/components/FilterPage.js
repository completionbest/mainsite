import React, { useState, useEffect } from 'react';
import axios from 'axios';
import VideoCard from './VideoCard';

function FilterPage() {
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [actors, setActors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedActors, setSelectedActors] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [actorSearch, setActorSearch] = useState('');
  const [categorySearch, setCategorySearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState(null);
  const [isFiltered, setIsFiltered] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:8080/api/videos')
      .then(response => {
        console.log('API Response for /api/videos:', response.data);
        setVideos(Array.isArray(response.data) ? response.data : []);
      })
      .catch(err => {
        console.error('Error fetching videos:', err);
        setError('Failed to load videos. Check backend connection.');
      });

    axios.get('http://localhost:8080/api/actors')
      .then(response => {
        console.log('API Response for /api/actors:', response.data);
        setActors(Array.isArray(response.data) ? response.data : []);
      })
      .catch(err => {
        console.error('Error fetching actors:', err);
        setError('Failed to load actors.');
      });

    axios.get('http://localhost:8080/api/videos/categories')
      .then(response => {
        console.log('API Response for /api/videos/categories:', response.data);
        setCategories(Array.isArray(response.data) ? response.data : []);
      })
      .catch(err => {
        console.error('Error fetching categories:', err);
        setError('Failed to load categories.');
      });
  }, []);

  useEffect(() => {
    let result = [...videos];

    if (selectedActors.length > 0) {
      result = result.filter(video =>
        selectedActors.some(actorId => video.actors.some(actor => actor.id === parseInt(actorId)))
      );
    }

    if (selectedCategories.length > 0) {
      result = result.filter(video =>
        selectedCategories.every(category =>
          video.categories.some(c => c.name === category)
        )
      );
    }

    if (searchQuery) {
      result = result.filter(video =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (video.actors && video.actors.some(actor => actor.name.toLowerCase().includes(searchQuery.toLowerCase()))) ||
        (video.categories && video.categories.some(c => c.name.toLowerCase().includes(searchQuery.toLowerCase())))
      );
    }

    setFilteredVideos(result);
  }, [selectedActors, selectedCategories, searchQuery, videos]);

  const handleActorChange = (actorId) => {
    setSelectedActors(prev =>
      prev.includes(actorId) ? prev.filter(id => id !== actorId) : [...prev, actorId]
    );
  };

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(cat => cat !== category) : [...prev, category]
    );
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const filteredActors = Array.isArray(actors) ? actors.filter(actor =>
    actor.name.toLowerCase().includes(actorSearch.toLowerCase())
  ) : [];

  const filteredCategories = Array.isArray(categories) ? categories.filter(category =>
    category.toLowerCase().includes(categorySearch.toLowerCase())
  ) : [];

  return (
    <div className="filter-page">
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={(e) => { e.preventDefault(); setIsFiltered(true); }}>
        <div className="filter-box">
          <label>Filter by Actors:</label>
          <input
            type="text"
            className="filter-input"
            value={actorSearch}
            onChange={(e) => setActorSearch(e.target.value)}
            placeholder="Search actors..."
          />
          {actorSearch && (
            <div className="checkbox-container">
              {filteredActors.length > 0 ? (
                filteredActors.map(actor => (
                  <div key={actor.id}>
                    <input
                      type="checkbox"
                      id={`actor-${actor.id}`}
                      checked={selectedActors.includes(actor.id.toString())}
                      onChange={() => handleActorChange(actor.id.toString())}
                    />
                    <label htmlFor={`actor-${actor.id}`}>{actor.name}</label>
                  </div>
                ))
              ) : (
                <p>No matching actors found.</p>
              )}
            </div>
          )}
        </div>
        <div className="filter-box">
          <label>Filter by Categories:</label>
          <input
            type="text"
            className="filter-input"
            value={categorySearch}
            onChange={(e) => setCategorySearch(e.target.value)}
            placeholder="Search categories..."
          />
          {categorySearch && (
            <div className="checkbox-container">
              {filteredCategories.length > 0 ? (
                filteredCategories.map(category => (
                  <div key={category}>
                    <input
                      type="checkbox"
                      id={`category-${category}`}
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryChange(category)}
                    />
                    <label htmlFor={`category-${category}`}>{category}</label>
                  </div>
                ))
              ) : (
                <p>No matching categories found.</p>
              )}
            </div>
          )}
        </div>
        <div className="filter-box">
          <label>Search:</label>
          <input
            type="text"
            className="filter-input"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search videos, actors, or categories..."
          />
        </div>
        <button type="submit" className="search-btn">Apply Filters</button>
      </form>
      {isFiltered && (
        <div className="video-list-container">
          <h2>Filtered Videos</h2>
          <div className="video-list">
            {filteredVideos.length > 0 ? (
              filteredVideos.map(video => (
                <VideoCard key={video.id} video={video} />
              ))
            ) : (
              <p>No videos match the filters.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default FilterPage;