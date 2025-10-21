import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        localStorage.setItem("user", JSON.stringify({ email, password }));
        alert("Rejestracja udana! Możesz się zalogować.");
        navigate("/login");
    };

    return (
        <div>
            <h2>Rejestracja</h2>
            <form onSubmit={handleRegister}>
                <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required /><br />
                <input placeholder="Hasło" type="password" value={password} onChange={e => setPassword(e.target.value)} required /><br />
                <button type="submit">Zarejestruj się</button>
            </form>
            <p>Masz już konto? <Link to="/login">Zaloguj się</Link></p>
        </div>
    );
}

export default Register;