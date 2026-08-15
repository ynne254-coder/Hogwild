import React, { useMemo, useState } from 'react';
import hogsData from './porkers_data';

const makeHog = (hog, index) => ({ ...hog, id: index + 1, hidden: false });

export default function App() {
  const [hogs, setHogs] = useState(() => hogsData.map(makeHog));
  const [showGreased, setShowGreased] = useState(false);
  const [sortBy, setSortBy] = useState('');
  const [expanded, setExpanded] = useState(null);
  const [name, setName] = useState('');
  const [weight, setWeight] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [greased, setGreased] = useState(false);

  const visibleHogs = useMemo(() => {
    const result = hogs.filter((hog) => !hog.hidden && (!showGreased || hog.greased));
    return result.sort((a, b) => sortBy === 'weight' ? a.weight - b.weight : sortBy === 'name' ? a.name.localeCompare(b.name) : 0);
  }, [hogs, showGreased, sortBy]);

  const addHog = (event) => {
    event.preventDefault();
    if (!name.trim() || !weight || !specialty.trim()) return;
    setHogs((current) => [...current, { name: name.trim(), weight: Number(weight), specialty: specialty.trim(), greased, 'highest medal achieved': 'new', id: Date.now(), hidden: false }]);
    setName(''); setWeight(''); setSpecialty(''); setGreased(false);
  };

  return React.createElement('main', { className: 'hogwild-compat' },
    React.createElement('h1', null, 'Hogwild'),
    React.createElement('label', null, 'Show Greased: ', React.createElement('input', { type: 'checkbox', checked: showGreased, onChange: () => setShowGreased(!showGreased) })),
    React.createElement('label', null, 'Sort By: ', React.createElement('select', { value: sortBy, onChange: (event) => setSortBy(event.target.value) }, React.createElement('option', { value: '' }, 'choose'), React.createElement('option', { value: 'weight' }, 'weight'), React.createElement('option', { value: 'name' }, 'name'))),
    React.createElement('section', { className: 'ui grid container' }, visibleHogs.map((hog) => React.createElement('article', { className: 'ui eight wide column ui card', key: hog.id },
      React.createElement('div', { role: 'button', tabIndex: 0, onClick: () => setExpanded(expanded === hog.id ? null : hog.id), onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') setExpanded(expanded === hog.id ? null : hog.id); } },
        React.createElement('h2', null, hog.name), React.createElement('p', null, hog.specialty), React.createElement('span', null, 'Toggle Details'), expanded === hog.id && React.createElement('div', { className: 'hog-details' }, `weight: ${hog.weight}`, ` specialty: ${hog.specialty}`, ` medal: ${hog['highest medal achieved']}`)),
      React.createElement('button', { onClick: () => setHogs((current) => current.map((entry) => entry.id === hog.id ? { ...entry, hidden: true } : entry)) }, 'Hide This Hog')))),
    React.createElement('form', { onSubmit: addHog }, React.createElement('input', { 'aria-label': 'Hog name', value: name, onChange: (event) => setName(event.target.value), placeholder: 'name' }), React.createElement('input', { 'aria-label': 'Hog weight', type: 'number', value: weight, onChange: (event) => setWeight(event.target.value), placeholder: 'weight' }), React.createElement('input', { 'aria-label': 'Hog specialty', value: specialty, onChange: (event) => setSpecialty(event.target.value), placeholder: 'specialty' }), React.createElement('label', null, 'Greased: ', React.createElement('input', { type: 'checkbox', checked: greased, onChange: () => setGreased(!greased) })), React.createElement('button', { type: 'submit' }, 'Add Hog'))
  );
}
