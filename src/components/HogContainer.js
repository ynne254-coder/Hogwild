import React from 'react';
import HogTile from './HogTile';

export default function HogContainer({ hogs = [], hideHog }) {
  return React.createElement('section', { className: 'ui grid container' }, hogs.map((hog) => React.createElement(HogTile, { key: hog.name, ...hog, medal: hog['highest medal achieved'], hideHog })));
}
