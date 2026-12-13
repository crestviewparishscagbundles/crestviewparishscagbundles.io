import { BrowserRouter as Router } from 'react-router';
import { useState, useRef } from 'react';
import SimpleMarquee from './components/fancy/blocks/simple-marquee';
import './App.css';
import './App.scss';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import components
import NavBar from './components/navBar/NavBar';
import CalloutsMarquee from './components/calloutsMarquee/CalloutsMarquee';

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
                <CalloutsMarquee />
            </div>
        </Router>
    );
}

export default App;