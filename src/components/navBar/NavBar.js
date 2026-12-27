import { useState, useEffect } from 'react';
import { Nav, Navbar } from 'react-bootstrap';
import { NavLink, useLocation } from 'react-router';
import './NavBar.scss';

// Import images
import SCAGLifetimePowertrain from '../../images/powertrain.png';
import ParishCrestviewLogo from '../../images/parishCrestviewLogo.png';

function NavBar({ onNavBarToggled })
{
    const [isToggled, setIsToggled] = useState(true);
    const toggle = () => {
        setIsToggled(!isToggled);
        onNavBarToggled(!isToggled);
    }

    const linkClicked = () => {
        if (!isToggled)
        {
            toggle();
        }
    }

    window.onbeforeunload = () => {
        if (!isToggled)
        {
            toggle();
        }
    }


    useEffect(() => {
        const handleScroll = () => {
            if (!isToggled)
            {
                toggle();
            }
        }

        window.addEventListener('scroll', handleScroll);

        return () => {
            window.removeEventListener('scroll', handleScroll);
        }
    }, [isToggled]); 


    return (
        <Navbar collapseOnSelect expand="xs" variant='dark' className='navbar' onToggle={toggle} expanded={!isToggled}>
            <a>
                <img src={SCAGLifetimePowertrain} alt="Logo for Parish Tractor Crestview's SCAG Lifetime Powertrain Warranty" className='ptw-logo' />
            </a>
            <Navbar.Brand className="brand">
                <a href="/">
                    <img src={ParishCrestviewLogo} alt="Parish Tractor Crestview logo" className="ptc-logo" />
                </a>
            </Navbar.Brand>
            <Navbar.Toggle aria-controls='navbar-collapse' aria-expanded='false' className='navbar-toggle' />
            <Navbar.Collapse id='navbar-collapse' className="navbar-collapse">
                <Nav>
                    <NavLink to="" className="nav-link" onClick={linkClicked}>Bundles</NavLink>
                    <NavLink to="/FAQs" className="nav-link" onClick={linkClicked}>FAQs</NavLink>
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    );
}

export default NavBar;