import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function AddVideoForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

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
  const [loading, setLoading] = useState(true);

  // Effect to fetch initial data (actors and all categories)
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const actorsRes = await axios.get('http://localhost:8080/api/actors');
        setActors(Array.isArray(actorsRes.data) ? actorsRes.data : []);

        const categoriesRes = await axios.get('http://localhost:8080/api/videos/categories');
        setCategories(Array.isArray(categoriesRes.data) ? categoriesRes.data : []);
      } catch (err) {
        console.error('Error fetching initial data:', err);
        setError('Failed to load required data. Please try again.');
      }
    };

    fetchInitialData();
  }, []);
  
  // Effect to fetch video data if in edit mode
  useEffect(() => {
    if (isEditMode) {
      axios.get(`http://localhost:8080/api/videos/${id}`)
        .then(response => {
          const video = response.data;
          setTitle(video.title);
          setThumbnailUrl(video.thumbnailUrl);
          setDescription(video.description);
          setLinks([video.link1 || '', video.link2 || '', video.link3 || '', video.link4 || '']);
          
          const actorIds = video.actors.map(actor => actor.id.toString());
          setSelectedActors(actorIds);
          
          // --- THIS IS THE CORRECTED LOGIC ---
          // Populate the form with ALL current categories of the video.
          // This allows the user to see and uncheck any of them.
          const allCategoryNames = video.categories.map(cat => cat.name);
          setSelectedCategories(allCategoryNames);
            
          setLoading(false);
        })
        .catch(err => {
          console.error("Failed to fetch video data for editing:", err);
          setError("Could not load video data for editing.");
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [id, isEditMode]);


  const handleSubmit = async (e) => {
    e.preventDefault();
    const videoPayload = {
      title,
      thumbnailUrl,
      description,
      actorIds: selectedActors.map(id => parseInt(id)),
      categoryNames: selectedCategories,
      link1: links[0],
      link2: links[1],
      link3: links[2],
      link4: links[3],
    };

    try {
      if (isEditMode) {
        await axios.put(`http://localhost:8080/api/videos/${id}`, videoPayload, {
          headers: { 'Content-Type': 'application/json' },
        });
        alert('Video updated successfully!');
      } else {
        await axios.post('http://localhost:8080/api/videos', videoPayload, {
          headers: { 'Content-Type': 'application/json' },
        });
        alert('Video added successfully!');
      }
      navigate('/');
    } catch (err) {
      console.error('Error submitting video:', err.response ? err.response.data : err.message);
      setError(`Failed to submit video: ${err.response?.data?.message || err.message}`);
    }
  };

  // All other helper functions remain the same...

  const handleActorChange = (actorId) => {
    setSelectedActors(prev => prev.includes(actorId) ? prev.filter(id => id !== actorId) : [...prev, actorId]);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategories(prev => prev.includes(category) ? prev.filter(cat => cat !== category) : [...prev, category]);
  };

  const addNewCategory = () => {
    if (newCategory && !selectedCategories.includes(newCategory)) {
      setSelectedCategories([...selectedCategories, newCategory]);
      setNewCategory('');
    }
  };

  const handleLinkChange = (index, value) => {
    const newLinks = [...links];
    newLinks[index] = value;
    setLinks(newLinks);
  };

  const filteredActors = Array.isArray(actors) ? actors.filter(actor => actor.name.toLowerCase().includes(actorSearch.toLowerCase())) : [];
  const filteredCategories = Array.isArray(categories) ? categories.filter(category => category.toLowerCase().includes(categorySearch.toLowerCase())) : [];
  const isAddButtonDisabled = !newCategory || categories.includes(newCategory) || selectedCategories.includes(newCategory);

  if (loading) return <p>Loading form...</p>;

  // The JSX for the form remains exactly the same
  return (
    <div className="add-video-form">
      <h2>{isEditMode ? 'Edit Video' : 'Add New Video'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="video-title">Title</label>
          <input id="video-title" type="text" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="video-thumb">Thumbnail URL</label>
          <input id="video-thumb" type="text" className="form-input" value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="video-desc">Description</label>
          <textarea id="video-desc" className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="video-actors">Actors</label>
          <input id="video-actors" type="text" className="form-input" value={actorSearch} onChange={(e) => setActorSearch(e.target.value)} placeholder="Search actors..." />
          {actorSearch && (
            <div className="checkbox-container">
              {filteredActors.map(actor => (
                <div key={actor.id}>
                  <input type="checkbox" id={`actor-${actor.id}`} checked={selectedActors.includes(actor.id.toString())} onChange={() => handleActorChange(actor.id.toString())} />
                  <label htmlFor={`actor-${actor.id}`}>{actor.name}</label>
                </div>
              ))}
            </div>
          )}
        </div>
        <div>
          <label htmlFor="video-categories">Categories</label>
          <input id="video-categories" type="text" className="form-input" value={categorySearch} onChange={(e) => setCategorySearch(e.target.value)} placeholder="Search existing categories..." />
          {categorySearch && (
            <div className="checkbox-container">
              {filteredCategories.map(category => (
                <div key={category}>
                  <input type="checkbox" id={`category-${category}`} checked={selectedCategories.includes(category)} onChange={() => handleCategoryChange(category)} />
                  <label htmlFor={`category-${category}`}>{category}</label>
                </div>
              ))}
            </div>
          )}
          <div className="add-new-container" style={{ marginTop: '16px' }}>
            <input type="text" className="form-input" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} placeholder="Add new category" />
            <button type="button" onClick={addNewCategory} disabled={isAddButtonDisabled}>Add</button>
          </div>
          <p style={{ marginTop: '8px' }}>Selected: {selectedCategories.join(', ') || 'None'}</p>
        </div>
        <div>
          <label>Links</label>
          {links.map((link, index) => (
            <input key={index} type="text" className="form-input" value={link} onChange={(e) => handleLinkChange(index, e.target.value)} placeholder={`Server Link ${index + 1}`} style={{ marginBottom: '8px' }} />
          ))}
        </div>
        <button type="submit" className="primary-btn">
          {isEditMode ? 'Update Video' : 'Submit Video'}
        </button>
      </form>
    </div>
  );
}

export default AddVideoForm;