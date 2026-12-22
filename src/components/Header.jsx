import {useState} from 'react';
import { Link, NavLink } from 'react-router';
import Logo from './Logo';

export default function Header() {
    const [open, setOpen] = useState(false);
    return (
        <header className='header'>
            <div className='header--inner'>
            <Logo/>
            <nav id='main-nav' aria-label='Main' className={open ? 'header--nav header--nav--open' : 'header--nav'} onClick={() => setOpen(false)}>
                <div className='header--links'>
                <Link to="/#features" className='header--link'>Features</Link>
                <NavLink to="/how-it-works" className='header--link'>How it works</NavLink>
                <NavLink to="/pricing" className='header--link'>Pricing</NavLink>
                <Link to="/#faq" className='header--link'>FAQ</Link>
                </div>
                <div className='header--actions'>
                <Link to="/login" className='header--link'>Sign in</Link>
                <Link to="/signup" className='header--link'>Get started free</Link>
                </div>
            </nav>
            </div>
        </header>
    );
}