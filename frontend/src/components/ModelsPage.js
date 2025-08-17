import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ModelsPage() {
  const [actors, setActors] = useState([]);
  const [showDetails, setShowDetails] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:8080/api/actors')
      .then(response => {
        console.log('Actors Response:', response.data);
        setActors(response.data);
      })
      .catch(error => {
        console.error('Error fetching actors:', error);
        setError('Failed to load models. Check backend connection.');
      });
  }, []);

  const toggleDetails = (id) => {
    setShowDetails(prev => ({ ...prev, [id]: !prev[id] }));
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
              style={{ cursor: 'pointer' }}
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
                  <p><strong>Attributes:</strong> {Array.isArray(actor.attributes) && actor.attributes.length > 0 ? (
                    actor.attributes.map((attribute, index) => (
                      <span key={index}>
                        {index > 0 && ', '}
                        <a href={`/videos/actor/${actor.id}/category/${attribute}`} style={{ marginRight: '5px' }}>
                          {attribute}
                        </a>
                      </span>
                    ))
                  ) : 'N/A'}</p>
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