import {useState} from 'react';
import { Link, NavLink } from 'react-router';

export default function Header() {
    const [open, setOpen] = useState(false);
    return (
        <header className='header'>
            <Link to="/" className='header--logo'>FlowDesk</Link>
            <button type='button' className='header--toggle' aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
            <nav className={open ? 'header--nav header--nav--open' : 'header--nav'} onClick={() => setOpen(false)}>
                <Link to="/#features" className='header--link'>Features</Link>
                <NavLink to="/how-it-works" className='header--link'>How it works</NavLink>
                <NavLink to="/pricing" className='header--link'>Pricing</NavLink>
                <Link to="/#faq" className='header--link'>FAQ</Link>
                <Link to="/login" className='header--link'>Sign in</Link>
                <Link to="/signup" className='header--link'>Get started free</Link>
            </nav>
        </header>
    );
}