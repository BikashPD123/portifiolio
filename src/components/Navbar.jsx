import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className='Container'>
            <h1 className='para'><i>BIKASH</i></h1>


            <div className="hamburger" onClick={() => setOpen(!open)}>
                <span></span>
                <span></span>
                <span></span>
            </div>


            <div className="navbar" style={{ display: open ? 'flex' : '' }}>
                <ul>
                    <li><NavLink to='/' activeClassName="active">Home</NavLink></li>
                    <li><NavLink to='/about' activeClassName="active">About</NavLink></li>
                    <li><NavLink to='/contact' activeClassName="active">Contact</NavLink></li>
                    <li><NavLink to='/projects' activeClassName="active">Project</NavLink></li>
                </ul>
            </div>
        </nav>
    );
}

export default Navbar;
