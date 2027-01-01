import { BrowserRouter as Router, Routes, Route } from 'react-router';
import { useState, useRef } from 'react';
import './App.css';
import './App.scss';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import components
import NavBar from './components/navBar/NavBar';
import CalloutsMarquee from './components/calloutsMarquee/CalloutsMarquee';
import BundlesSection from './components/bundlesSection/BundlesSection';
import FAQs from './components/faqs/FAQs';

function App() {
    const [isNavBarToggled, setIsNavBarToggled] = useState(true);

    const NavBarToggled = (navBarStatus) => {
        setIsNavBarToggled(navBarStatus);
        console.log(`NavBar toggle status chaged to: ${isNavBarToggled}`);
    }

    return(
        <Router basename={process.env.PUBLIC_URL}>
            <div className='App'>
                <NavBar onNavBarToggled={NavBarToggled} />
                <CalloutsMarquee />
                <Routes>
                    <Route path="/" element={<BundlesSection />} />
                    <Route path="/FAQs" element={<FAQs />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;