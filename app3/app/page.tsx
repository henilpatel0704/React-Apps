'use client';

import React from 'react';


export default function App() {
  // a function to handle click event
  function handleClick(e) {
    alert('Button was clicked');
  }

  return (
    <div>
      <h1>Event Handling</h1>

      {/* using the onClick event handler and passing the function in it */}
      <button onClick={handleClick}>Click Me!</button>
      {/* don't do "onClick={handleClick()}" otherwise the function will be executed even if the button is not clicked on every render because it is invoked */}
    </div>
  );
}
