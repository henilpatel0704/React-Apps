"use client";

// importing useState hook from react
import React from 'react';
import { useState } from 'react';


export default function App() {
  // destructuring the useState hook array and setting an initial value of 0
  const [number, setNumber] = useState(0);

  // declaring a function which handles click event

  function handleChange(e) {
    // if button class contains increment then increment the number else decrement it by 1 - this is a ternary operator

    // the setNumber function accepts a callback function which returns a value based on the previous value

    e.target.classList.contains('increment')
      ? setNumber((prev) => prev + 1)
      : setNumber((prev) => prev - 1);
  }

  return (
    <div>
      <h1>Counter</h1>

      {/* using the number state value from useState hook */}
      <p>Number: {number}</p>

      {/* increment & decrement buttons */}
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button onClick={(e) => handleChange(e)} className="increment">
          +
        </button>
        <button onClick={(e) => handleChange(e)} className="decrement">
          -
        </button>
      </div>

      {/* reset button */}
      <button
        style={{ marginTop: '1rem' }}
        className="reset"
        onClick={() => setNumber(0)}
      >
        Reset
      </button>
    </div>
  );
}
