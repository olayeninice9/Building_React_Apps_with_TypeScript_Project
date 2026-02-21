import React from 'react';

// Step 2.1: Create an interface for the props
interface GreetingProps {
  name: string;  // 'name' prop must be a string
}

// Step 2.2: Apply the interface to the component
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;