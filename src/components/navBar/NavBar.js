import { useState, useEffect } from 'react';
import './NavBar.scss';
import { Nav, Navbar } from 'react-bootstrap';

// Import images
import ScagLifetimePowertrain from '../../images/powertrain.png';
import ParishCrestviewLogo from '../../images/parishCrestviewLogo.png';

function NavBar({ onNavBarToggled })
{
    return (
        <Navbar collapseOnSelect expand="xs" variant='dark' className='navbar'>
            <a>
                <img src={ScagLifetimePowertrain} alt="Logo for Parish Tractor Crestview's Scag Lifetime Powertrain Warranty" className='ptw-logo' />
            </a>
            <Navbar.Brand className="brand">
                <a>
                    <img src={ParishCrestviewLogo} alt="Parish Tractor Crestview logo" className="ptc-logo" />
                </a>
            </Navbar.Brand>
            <Navbar.Toggle aria-controls='navbar-collapse' aria-expanded='false' className='navbar-toggle' />
        </Navbar>
    );
}

export default NavBar;