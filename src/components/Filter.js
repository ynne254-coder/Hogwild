import React from 'react';

export default function Filter({ showGreased, toggleGreased, sortBy, handleSort }) {
  return React.createElement('div', { className: 'filter' },
    React.createElement('label', null, 'Show Greased: ', React.createElement('input', { type: 'checkbox', checked: Boolean(showGreased), onChange: toggleGreased })),
    React.createElement('label', null, 'Sort By: ', React.createElement('select', { value: sortBy || '', onChange: handleSort }, React.createElement('option', { value: '' }, 'choose'), React.createElement('option', { value: 'weight' }, 'weight'), React.createElement('option', { value: 'name' }, 'name')))
  );
}
