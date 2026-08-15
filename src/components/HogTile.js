import React, { useState } from 'react';

export default function HogTile({ name, specialty, weight, greased, medal, hideHog = () => {} }) {
  const [showDetails, setShowDetails] = useState(false);
  return React.createElement('article', { className: 'ui card hog-tile' },
    React.createElement('h2', null, name),
    React.createElement('p', null, specialty),
    React.createElement('button', { onClick: () => setShowDetails(!showDetails) }, 'Toggle Details'),
    React.createElement('button', { onClick: () => hideHog(name) }, 'Hide This Hog'),
    showDetails && React.createElement('div', null, `weight: ${weight}`, ` specialty: ${specialty}`, ` medal: ${medal}`, greased ? ' greased' : '')
  );
}
