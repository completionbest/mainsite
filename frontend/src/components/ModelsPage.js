import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function ModelsPage() {
  const [actors, setActors] = useState([]);
  const [showDetails, setShowDetails] = useState({});
  const [error, setError] = useState(null);

  const fetchActors = () => {
    axios.get('http://localhost:8080/api/actors')
      .then(response => {
        setActors(response.data);
      })
      .catch(error => {
        console.error('Error fetching actors:', error);
        setError('Failed to load models. Check backend connection.');
      });
  };

  useEffect(() => {
    fetchActors();
  }, []);

  const toggleDetails = (id) => {
    setShowDetails(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDelete = (actorId, actorName) => {
    if (window.confirm(`Are you sure you want to delete "${actorName}"?`)) {
      axios.delete(`http://localhost:8080/api/actors/${actorId}`)
        .then(() => {
          alert('Model deleted successfully!');
          fetchActors();
        })
        .catch(err => {
          console.error('Error deleting model:', err);
          alert('Failed to delete model.');
        });
    }
  };

  if (error) return <p>{error}</p>;

  return (
    <div className="models-list">
      {actors.length > 0 ? (
        actors.map(actor => (
          <div key={actor.id} className="model-card">
            <img
              src={actor.thumbnailUrl}
              alt={actor.name}
              className="model-thumbnail"
              onClick={() => toggleDetails(actor.id)}
            />
            <div className="card-content">
              <h3 onClick={() => toggleDetails(actor.id)} style={{ cursor: 'pointer' }}>
                {actor.name}
              </h3>
              <button onClick={() => toggleDetails(actor.id)} className="show-more-btn">
                more info &gt;&gt;
              </button>
              {showDetails[actor.id] && (
                <div className="model-details">
                  <p>
                    <strong>Attributes:</strong> {Array.isArray(actor.attributes) && actor.attributes.length > 0
                      ? actor.attributes.join(', ')
                      : 'N/A'}
                  </p>
                  
                  <div style={{ marginTop: '16px', display: 'flex', gap: '10px' }}>
                    <Link to={`/edit-model/${actor.id}`} className="primary-btn" style={{padding: '8px 16px'}}>
                      Edit
                    </Link>
                    <button onClick={() => handleDelete(actor.id, actor.name)} className="primary-btn" style={{backgroundColor: '#dc3545', padding: '8px 16px', border: 'none'}}>
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))
      ) : (
        <p>No models available.</p>
      )}
    </div>
  );
}

export default ModelsPage;