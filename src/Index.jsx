import React from "react";
import { BrowserRouter as Router } from 'react-router-dom';
import App from './App';
const Index = () => {
  return (
    <div>
      <Router>
        <App />
      </Router>
    </div>
  );
};

export default Index;
