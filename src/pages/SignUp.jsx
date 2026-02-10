import '../css/account.css'
import { useState } from 'react';
import Account from './Account';

export default function SignUp() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [registered, setRegistered] = useState(false);

    function handleSignUp() {
        if(username !== '' && password !== '') {
            alert(`User ${username} registered!`);
            setRegistered(true);
        } else {
            alert('Complete username and password');
        }
    }

    if(registered) {
        return <Account />;
    }

    return (
        <div className="content-login">
            <div className="container-login">
                <div className="login-section">
                    <h1>Create your account</h1>
                    <hr/>
                    <div className="input-section">
                        <input type='text' placeholder='username' value={username} onChange={(e) => setUsername(e.target.value)} />
                        <br/>
                        <input type='password' placeholder='password' value={password} onChange={(e) => setPassword(e.target.value)} />
                        <br/>
                        <button onClick={handleSignUp}>Sign Up</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
