import '../css/account.css'
import { useState } from 'react';
import AccountPageUser from './AccountPageUser';
import SignUp from './SignUp';


export default function Account(){

    const usernameUser = "user";
    const passwordUser = "parola1234";

    const [logedInUser, stateLogedInUser] = useState(false);
    const [showSignUp, setShowSignUp] = useState(false);

    function inputVerify(){
        const usernameInput = document.getElementById("user").value;
        const passwordInput = document.getElementById("pass").value;

        if(usernameUser === usernameInput && passwordUser === passwordInput)
            stateLogedInUser(true);
        else
            alert("Invalid data!");
    }

    if(logedInUser) return <AccountPageUser/>
    if(showSignUp) return <SignUp/>

    return (
        <div className="content-login">
            <div className="container-login">
                <div className="login-section">
                    <h1>Connect to your account</h1>
                    <hr/>
                    <div className="input-section">
                        <input type='text' id="user" placeholder='username' required />
                        <br/>
                        <input type='text' id="pass" placeholder='password' required />
                        <br/>
                        <button type="submit" onClick={inputVerify}>Log in</button>
                    </div>
                </div>
                <p>
                    You don't have an account? -&nbsp;
                    <button onClick={() => setShowSignUp(true)}>Sign Up</button>
                </p>
            </div>
        </div>
    );
}
