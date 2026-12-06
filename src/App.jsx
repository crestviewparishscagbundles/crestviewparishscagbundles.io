import { BrowserRouter as Router } from 'react-router';
import { useState } from 'react';
import './App.css';
import './App.scss';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import components
import NavBar from '../src/components/navBar/NavBar';

function App() {
    const [isNavBarToggled, setIsNavBarToggled] = useState(true);

    const NavBarToggled = (navBarStatus) => {
        setIsNavBarToggled(navBarStatus);
        console.log(`NavBar toggle status chaged to: ${isNavBarToggled}`);
    }

    return(
        <Router>
            <div className='App'>
                <NavBar onNavBarToggled={NavBarToggled} />
            </div>
        </Router>
    );
}

export default App;