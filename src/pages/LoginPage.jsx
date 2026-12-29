import {useState} from 'react';
import {Link, useNavigate} from 'react-router';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../features/auth/authSlice';
import Logo from '../components/Logo';
import eyeIcon from '../assets/icons/eye.svg';

export default function LoginPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [email, setEmail] = useState(() => {
        return localStorage.getItem('flowdesk-email') || '';
    });
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showHelp, setShowHelp] = useState(false);
    const [rememberMe, setRememberMe] = useState(() => {
        return Boolean(localStorage.getItem('flowdesk-email'));
    });
    const [error, setError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        setError('');
        setEmailError('');
        setPasswordError('');

        let isValid = true;

        if (!email.trim()) {
            setEmailError('Email is required.');
            isValid = false;
        } else if (!event.currentTarget.elements.email.validity.valid) {
            setEmailError('Please enter a valid email address.');
            isValid = false;
        }

        if (!password) {
            setPasswordError('Password is required.');
            isValid = false;
        }

        if (!isValid) {
            return;
        }

        const demoUser = {
            id: '1',
            name: 'Anas Ubaid',
            email: 'admin@flowdesk.com',
        };

        if (
            email.trim().toLowerCase() !== demoUser.email ||
            password !== 'Flowdesk123'
        ) {
            setError('Invalid email or password.');
            return;
        }

        localStorage.removeItem('flowdesk-auth');
        sessionStorage.removeItem('flowdesk-auth');

        if (rememberMe) {
            localStorage.setItem('flowdesk-email', demoUser.email);
            localStorage.setItem(
                'flowdesk-auth',
                JSON.stringify(demoUser)
            );
        } else {
            localStorage.removeItem('flowdesk-email');
            sessionStorage.setItem(
                'flowdesk-auth',
                JSON.stringify(demoUser)
            );
        }

        dispatch(loginSuccess(demoUser));
        navigate('/app/dashboard', {replace: true});
    }

    return (
        <main className='login'>
            <div className='login--left'>
                <div className='login--content'>
                    <Logo/>
                    <h1 className='login--title'>Welcome back</h1>
                    <p className='login--subtitle'>
                        Sign in to your workspace.
                    </p>
                    {error &&(
                        <div className='login--error' role='alert'>
                            {error}
                        </div>
                    )}
                    <form className='login--form' onSubmit={handleSubmit} noValidate>
                        <div className='login--field'>
                            <label htmlFor='email'>Email</label>
                            <input
                            id='email'
                            name='email'
                            type='email'
                            placeholder='anas@ocyber.com'
                            value={email}
                            onChange={(e) => { setEmail(e.target.value);
                            setEmailError('');
                            setError('');
                            }}
                            autoComplete='email'
                            aria-invalid={Boolean(emailError)}
                            aria-describedby={emailError ? 'email-error' : undefined}
                            required
                            />
                            {emailError && (
                                <span id='email-error'  className='login--field-error' role='alert'>
                                    {emailError}
                                </span>
                            )}
                        </div>
                        <div className='login--field'>
                            <div className='login--label'>
                                <label htmlFor='password'>Password</label>
                                <button type='button' aria-expanded={showHelp} aria-controls='password-help' onClick={() => setShowHelp((prev) => !prev)} className='login--forgot'>
                                    Forgot password?
                                </button>
                            </div>
                            <p id='password-help' hidden={!showHelp}>
                                Password reset is unavailable in this demo.
                                Please use the demo credentials provided in the README.
                            </p>
                            <div className='login--password'>
                                <input
                                id='password'
                                name='password'
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => { setPassword(e.target.value);
                                    setPasswordError('');
                                    setError('');
                                }}
                                autoComplete='current-password'
                                aria-invalid={Boolean(passwordError)}
                                aria-describedby={
                                    passwordError  ? 'password-error' : undefined
                                }
                                required
                                />
                                <button type='button' className='login--eye' onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                                    <img src={eyeIcon} alt='' width='20' height='20'/>
                                </button>
                            </div>
                            {passwordError && (
                                <span id='password-error' className='login--field-error' role='alert'>
                                    {passwordError}
                                </span>
                            )}
                        </div>
                        <label className='login--remember'>
                            <input
                            type='checkbox'
                            checked={rememberMe}
                            onChange={(e) => {
                                setRememberMe(e.target.checked);
                            if (!e.target.checked) {
                                localStorage.removeItem('flowdesk-email');
                            }
                        }}
                        />
                        Remember me
                        </label>
                        <button type='submit' className='button button--primary'>
                            Sign in
                        </button>
                        <button type='button' className='button button--secondary' onClick={() => setError('Invalid email or password.')}>
                            Preview error state
                        </button>
                    </form>
                    <p className='login--signup'>
                        No account yet?{' '}
                        <Link to="/signup">Create one</Link>
                    </p>
                </div>
            </div>
            <aside className='login--right'>
                <div className='login--preview'>
                    <h2 className='login--headline'>
                        Every task, every  project,
                        <br/>
                        one clear board.
                    </h2>
                    <div className='login--card'>
                        <div className='login--card-header'>
                            <span>FD-12 . Website redesign</span>
                            <span>Due Dec 30</span>
                        </div>
                        <h3>Build kanban drag and drop</h3>
                        <progress
                        className='login--progress' 
                        value='3'
                        max='5'
                        aria-label='Checklist progress'
                        />
                        <p>Checklist 3 of 5 done</p>
                    </div>
                </div>
            </aside>
        </main>
    );
}