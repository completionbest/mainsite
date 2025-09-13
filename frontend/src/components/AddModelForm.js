import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function AddModelForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const [name, setName] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [attributes, setAttributes] = useState([]);
  const [newAttribute, setNewAttribute] = useState('');
  const [existingAttributes, setExistingAttributes] = useState([]);
  const [attributeSearch, setAttributeSearch] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:8080/api/actors/attributes')
      .then(response => {
        setExistingAttributes(response.data);
      });
  }, []);

  useEffect(() => {
    if (isEditMode) {
      axios.get(`http://localhost:8080/api/actors/${id}`)
        .then(response => {
          const model = response.data;
          setName(model.name);
          setThumbnailUrl(model.thumbnailUrl);
          setAttributes(model.attributes || []);
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, [id, isEditMode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const actorPayload = { name, thumbnailUrl, attributes };
    const request = isEditMode
      ? axios.put(`http://localhost:8080/api/actors/${id}`, actorPayload)
      : axios.post('http://localhost:8080/api/actors', actorPayload);
    request
      .then(() => {
        alert(`Model ${isEditMode ? 'updated' : 'added'} successfully!`);
        navigate('/actors');
      })
      .catch(err => setError(`Failed to submit model. ${err.message}`));
  };

  const handleAttributeChange = (attr) => {
    setAttributes(prev => prev.includes(attr) ? prev.filter(a => a !== attr) : [...prev, attr]);
  };

  const addNewAttribute = () => {
    if (newAttribute && !attributes.includes(newAttribute)) {
      setAttributes([...attributes, newAttribute]);
      if (!existingAttributes.includes(newAttribute)) {
        setExistingAttributes([...existingAttributes, newAttribute]);
      }
      setNewAttribute('');
    }
  };

  const filteredAttributes = existingAttributes
    .filter(attr => attr.toLowerCase().includes(attributeSearch.toLowerCase()));

  if (loading) return <p>Loading form...</p>;

  return (
    <div className="add-model-form">
      <h2>{isEditMode ? 'Edit Model' : 'Add New Model'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="model-name">Model Name</label>
          <input id="model-name" type="text" className="form-input" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="model-thumb">Thumbnail URL</label>
          <input id="model-thumb" type="text" className="form-input" value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="attribute-search">Attributes</label>
          <input id="attribute-search" type="text" className="form-input" value={attributeSearch} onChange={(e) => setAttributeSearch(e.target.value)} placeholder="Search existing attributes..." />
          {attributeSearch && (
            <div className="checkbox-container" style={{ marginTop: '16px' }}>
              {filteredAttributes.length > 0 ? (
                filteredAttributes.map(attr => (
                  <div key={attr}>
                    <input type="checkbox" id={attr} checked={attributes.includes(attr)} onChange={() => handleAttributeChange(attr)} />
                    <label htmlFor={attr}>{attr}</label>
                  </div>
                ))
              ) : <p>No matching attributes found.</p>}
            </div>
          )}
          <div className="add-new-container" style={{ marginTop: '16px' }}>
            <input type="text" className="form-input" value={newAttribute} onChange={(e) => setNewAttribute(e.target.value)} placeholder="Add new attribute" />
            <button type="button" onClick={addNewAttribute}>Add</button>
          </div>
          <p style={{ marginTop: '8px' }}>Selected: {attributes.join(', ')}</p>
        </div>
        <button type="submit" className="primary-btn">
          {isEditMode ? 'Update Model' : 'Submit Model'}
        </button>
      </form>
    </div>
  );
}

export default AddModelForm;