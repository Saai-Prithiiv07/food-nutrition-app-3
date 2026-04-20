import React, { Component } from 'react';
import { Box, Typography, Button } from '@mui/material';

/**
 * Conceptual Class Component for reference
 * Demonstrates:
 * 1. State initialization in constructor
 * 2. Lifecycle methods (componentDidMount, componentWillUnmount)
 * 3. Event handling and setState
 */
class ClassComponentExample extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
      timestamp: new Date().toLocaleTimeString(),
    };
    console.log('Constructor: Component is being initialized');
  }

  // Lifecycle: Runs after component is added to DOM
  componentDidMount() {
    console.log('componentDidMount: Component is now visible');
    this.timerID = setInterval(() => this.tick(), 1000);
  }

  // Lifecycle: Runs before component is removed from DOM
  componentWillUnmount() {
    console.log('componentWillUnmount: Cleaning up resources');
    clearInterval(this.timerID);
  }

  tick() {
    this.setState({
      timestamp: new Date().toLocaleTimeString(),
    });
  }

  handleIncrement = () => {
    // Updating state using this.setState
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <Box sx={{ p: 4, border: '1px dashed grey', mt: 4 }}>
        <Typography variant="h5" color="primary" gutterBottom>
          Class Component Example (Conceptual)
        </Typography>
        <Typography variant="body1">
          This component demonstrates how state and lifecycle methods work in older React patterns.
        </Typography>
        
        <Box sx={{ my: 2 }}>
          <Typography variant="h6">Current Count: {this.state.count}</Typography>
          <Button variant="contained" onClick={this.handleIncrement}>
            Increment in Class
          </Button>
        </Box>

        <Typography variant="caption" display="block">
          Current Time (Ticker): {this.state.timestamp}
        </Typography>
      </Box>
    );
  }
}

export default ClassComponentExample;
