import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddVideoForm() {
  const [title, setTitle] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [description, setDescription] = useState('');
  const [actors, setActors] = useState([]);
  const [selectedActors, setSelectedActors] = useState([]);
  const [actorSearch, setActorSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [categorySearch, setCategorySearch] = useState('');
  const [newCategory, setNewCategory] = useState('');
  const [links, setLinks] = useState(['', '', '', '']);
  const [error, setError] = useState(null);
  const [loadingActors, setLoadingActors] = useState(true);
  const [loadingCategories, setLoadingCategories] = useState(true);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setLoadingActors(true);
    axios.get('http://localhost:8080/api/actors')
      .then(response => {
        console.log('API Response for /api/actors:', response.data);
        setActors(Array.isArray(response.data) ? response.data : []);
        setLoadingActors(false);
      })
      .catch(err => {
        console.error('Error fetching actors:', err);
        setError('Failed to load actors. Ensure backend is running and actors exist.');
        setLoadingActors(false);
      });

    setLoadingCategories(true);
    axios.get('http://localhost:8080/api/videos/categories')
      .then(response => {
        console.log('API Response for /api/videos/categories:', response.data);
        setCategories(Array.isArray(response.data) ? response.data : []);
        setLoadingCategories(false);
      })
      .catch(err => {
        console.error('Error fetching categories:', err);
        setError('Failed to load categories. Ensure categories exist or check backend.');
        setLoadingCategories(false);
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Change the keys here to match the backend DTO
    const video = {
      title,
      thumbnailUrl,
      description,
      actorIds: selectedActors.map(id => parseInt(id)), // Changed 'actors' to 'actorIds'
      categoryNames: selectedCategories, // Changed 'categories' to 'categoryNames'
      link1: links[0],
      link2: links[1],
      link3: links[2],
      link4: links[3],
    };

    console.log('Sending video data (raw):', video); 
    const payload = JSON.stringify(video); 
    console.log('Sending video payload:', payload);

    try {
      const response = await axios.post('http://localhost:8080/api/videos', video, {
        headers: { 'Content-Type': 'application/json' },
      });
      console.log('Server response:', response.data); 
      alert('Video added successfully!');
      setTitle('');
      setThumbnailUrl('');
      setDescription('');
      setSelectedActors([]);
      setSelectedCategories([]);
      setLinks(['', '', '', '']);
      setNewCategory('');
      setError(null);
      refreshData();
    } catch (err) {
      console.error('Error adding video:', err.response ? err.response.data : err.message); 
      setError(`Failed to add video: ${err.response ? err.response.data.message : err.message}`);
    }
  };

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

  const addNewCategory = () => {
    if (newCategory && !selectedCategories.includes(newCategory) && !categories.includes(newCategory)) {
      setSelectedCategories([...selectedCategories, newCategory]);
      setNewCategory('');
    }
  };

  const handleLinkChange = (index, value) => {
    const newLinks = [...links];
    newLinks[index] = value;
    setLinks(newLinks);
  };

  const filteredActors = Array.isArray(actors) ? actors.filter(actor =>
    actor.name.toLowerCase().includes(actorSearch.toLowerCase())
  ) : [];

  const filteredCategories = Array.isArray(categories) ? categories.filter(category =>
    category.toLowerCase().includes(categorySearch.toLowerCase())
  ) : [];

  const isAddButtonDisabled = !newCategory || categories.includes(newCategory) || selectedCategories.includes(newCategory);

  return (
    <div className="add-video-form">
      <h2>Add New Video</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loadingActors || loadingCategories ? (
        <p>Loading data...</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label>Title:</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Thumbnail URL:</label>
            <input
              type="text"
              value={thumbnailUrl}
              onChange={(e) => setThumbnailUrl(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Description:</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Actors:</label>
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
            <button
              type="button"
              onClick={refreshData}
              style={{ marginTop: '10px', padding: '5px 10px' }}
            >
              Refresh Actors
            </button>
          </div>
          <div>
            <label>Categories:</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type="text"
                className="filter-input"
                value={categorySearch}
                onChange={(e) => setCategorySearch(e.target.value)}
                placeholder="Search categories..."
              />
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Add new category"
                style={{ flex: 1 }}
              />
              <button
                type="button"
                onClick={addNewCategory}
                disabled={isAddButtonDisabled}
                style={{ padding: '8px 15px' }}
              >
                Add
              </button>
            </div>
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
            <p>Selected Categories: {selectedCategories.join(', ') || 'None'}</p>
          </div>
          <div>
            <label>Links:</label>
            {links.map((link, index) => (
              <input
                key={index}
                type="text"
                value={link}
                onChange={(e) => handleLinkChange(index, e.target.value)}
                placeholder={`Link ${index + 1}`}
              />
            ))}
          </div>
          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  );
}

export default AddVideoForm;