import React from 'react';
import useCounter from '../hooks/useCounter';

function CounterDemo() {
  // Instance 1: Dimulai dari 0
  const counter1 = useCounter(0);
  
  // Instance 2: Dimulai dari 10
  const counter2 = useCounter(10);

  return (
    <div className="counter-demo">
      
      {/* --- Counter 1 (Start: 0) --- */}
      <div className="counter-group">
        <h3>Counter 1 (Start: 0)</h3>
        <p>Count: {counter1.count}</p>
        
        {/* Tombol untuk Counter 1 */}
        <button onClick={counter1.increment}>+</button>
        <button onClick={counter1.decrement}>-</button>
        <button onClick={counter1.reset}>Reset</button>
      </div>

      {/* --- Counter 2 (Start: 10) --- */}
      <div className="counter-group">
        <h3>Counter 2 (Start: 10)</h3>
        <p>Count: {counter2.count}</p>
        
        {/* Tombol untuk Counter 2 */}
        <button onClick={counter2.increment}>+</button>
        <button onClick={counter2.decrement}>-</button>
        <button onClick={counter2.reset}>Reset</button>
      </div>

      {/* --- Catatan --- */}
      <p className="demo-note">
        &#9989; Same hook logic, different instances with separate state
      </p>
      
    </div>
  );
}

export default CounterDemo;