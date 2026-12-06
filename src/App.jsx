import React from 'react';
import { BrowserRouter as Router } from 'react-router';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import components
import NavBar from '../src/components/navBar/NavBar';

function App() {
    return(
        <Router>
            <div className='App'>
                <NavBar onNavBarToggled={null} />
            </div>
        </Router>
    );
}

export default App;