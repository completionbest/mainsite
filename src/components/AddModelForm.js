import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddModelForm() {
  const [name, setName] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [attributes, setAttributes] = useState([]);
  const [newAttribute, setNewAttribute] = useState('');
  const [existingAttributes, setExistingAttributes] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8080/api/actors/attributes')
      .then(response => {
        setExistingAttributes(response.data);
      })
      .catch(err => {
        console.error('Error fetching attributes:', err);
        setError('Failed to load existing attributes.');
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const actor = {
      name,
      thumbnailUrl,
      attributes,
    };

    // Add the headers object to the axios post request
    axios.post('http://localhost:8080/api/actors', actor, {
      headers: {
        'Content-Type': 'application/json',
      },
    })
      .then(response => {
        alert('Model added successfully!');
        setName('');
        setThumbnailUrl('');
        setAttributes([]);
        setNewAttribute('');
      })
      .catch(err => {
        console.error('Error adding model:', err);
        setError('Failed to add model. Check console for details.');
      });
  };

  const handleAttributeChange = (attr) => {
    setAttributes(prev => 
      prev.includes(attr) ? prev.filter(a => a !== attr) : [...prev, attr]
    );
  };

  const addNewAttribute = () => {
    if (newAttribute && !attributes.includes(newAttribute) && !existingAttributes.includes(newAttribute)) {
      setAttributes([...attributes, newAttribute]);
      setNewAttribute('');
    }
  };

  return (
    <div className="add-model-form">
      <h2>Add New Model</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Actor Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
          <label>Attributes:</label>
          {existingAttributes.length > 0 ? (
            existingAttributes.map(attr => (
              <div key={attr}>
                <input
                  type="checkbox"
                  id={attr}
                  checked={attributes.includes(attr)}
                  onChange={() => handleAttributeChange(attr)}
                />
                <label htmlFor={attr}>{attr}</label>
              </div>
            ))
          ) : (
            <p>No existing attributes available.</p>
          )}
          <div>
            <input
              type="text"
              value={newAttribute}
              onChange={(e) => setNewAttribute(e.target.value)}
              placeholder="Add new attribute"
            />
            <button type="button" onClick={addNewAttribute}>Add</button>
          </div>
          <p>Selected Attributes: {attributes.join(', ')}</p>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default AddModelForm;