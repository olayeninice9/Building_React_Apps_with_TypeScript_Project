import React, { Component } from 'react';

// Step 3.1: Define props interface (empty for now)
interface CounterProps {
  // Add any props here if needed in the future
}

// Step 3.2: Define state interface
interface CounterState {
  count: number;  // 'count' must be a number
}

// Step 3.3: Apply interfaces to the Component
class Counter extends Component<CounterProps, CounterState> {
  // Step 3.4: Type the state
  state: CounterState = {
    count: 0
  };

  // Step 3.5: Type the method return
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;