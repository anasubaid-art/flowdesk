import {Link} from 'react-router';
import logoLight from '../assets/logo/flowdesk-logo-light@2x.png';
import logoDark from '../assets/logo/flowdesk-logo-dark@2x.png';

export default function Logo() {
    return (
        <Link to="/" className='logo' aria-label='FlowDesk home'>
            <img src={logoLight} alt="" width="140" height="32" className='logo--img logo--img--light'/>
            <img src={logoDark} alt="" width="140" height="32" className='logo--img logo--img--dark'/>
        </Link>
    );
}