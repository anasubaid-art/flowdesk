import {useState} from 'react';
import { Link, NavLink } from 'react-router';
import Logo from './Logo';

export default function Header() {
    const [open, setOpen] = useState(false);
    return (
        <header className='header'>
            <div className='header--inner'>
            <Logo/>
            <button type='button' className='header--toggle' aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls='main-nav' onClick={() => setOpen(!open)}>
                {open ? 'X' : '☰'}
            </button>
            <nav id='main-nav' aria-label='Main' className={open ? 'header--nav header--nav--open' : 'header--nav'} onClick={() => setOpen(false)}>
                <div className='header--links'>
                <Link to="/#features" className='header--link'>Features</Link>
                <NavLink to="/#how-it-works" className='header--link'>How it works</NavLink>
                <NavLink to="/pricing" className='header--link'>Pricing</NavLink>
                <Link to="/#faq" className='header--link'>FAQ</Link>
                </div>
                <div className='header--actions'>
                <Link to="/login" className='button button--secondary'>Sign in</Link>
                <Link to="/signup" className='button button--primary'>Get started free</Link>
                </div>
            </nav>
            </div>
        </header>
    );
}