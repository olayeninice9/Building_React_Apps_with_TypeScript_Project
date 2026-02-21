import React from 'react';
import Greeting from './Greeting';
import Counter from './Counter';
import './App.css'; // or your CSS file

function App() {
  return (
    <div className="App">
      <h1>TypeScript React App</h1>
      <Greeting name="World" />
      <Counter />
    </div>
  );
}

export default App;