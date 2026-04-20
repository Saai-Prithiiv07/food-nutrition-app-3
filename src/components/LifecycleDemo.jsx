import React from 'react';

export default class LifecycleDemo extends React.Component {
  constructor(props) {
    super(props);
    this.state = { counter: 0 };
  }

  componentDidMount() {
    console.log('LifecycleDemo mounted.');
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.counter !== this.state.counter) {
      console.log('LifecycleDemo updated, counter changed.');
    }
  }

  componentWillUnmount() {
    console.log('LifecycleDemo will unmount.');
  }

  render() {
    return (
      <div>
        <h3>Class Component Example</h3>
        <p>Counter: {this.state.counter}</p>
        <button type="button" onClick={() => this.setState({ counter: this.state.counter + 1 })}>
          Increment
        </button>
      </div>
    );
  }
}
