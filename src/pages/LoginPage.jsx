import {useState} from 'react';
import {Link} from 'react-router';
import Logo from '../components/Logo';

export default function LogoinPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, seetShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [error, setError] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        setError('');
        if (!email.trim() || !password) {
            setError('Please enter your email and password.');
            return;
        }
    }

    return (
        <main className='login'>
            <div className='login--left'>
                <div className='login--content'>
                    <Logo/>
                    <h1 className='login--title'>Welcome back</h1>
                    <p className='login--subtitle'>
                        Sign in to your worksapce.
                    </p>
                    {error &&(
                        <div className='login--error' role='alert'>
                            {error}
                        </div>
                    )}
                    <form className='login--form' onSubmit={handleSubmit}>
                        <div className='login--field'>
                            <label htmlFor='email'>Email</label>
                            <input
                            id='email'
                            type='email'
                            placeholder='anas@ocyber.com'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete='email'
                            required
                            />
                        </div>
                        <div className='login--field'>
                            <div className='login--label'>
                                <label htmlFor='password'>Password</label>
                                <span className='login--forgot'>
                                    Forgot password?
                                </span>
                            </div>
                            <div className='login--password'>
                                <input
                                id='password'
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete='current-password'
                                required
                                />
                                <button type='button' className='login--eye' onClick={() => seetShowPassword(!showPassword)}>
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>
                        <label className='login--remember'>
                            <input
                            type='checkbox'
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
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