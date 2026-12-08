import { useEffect } from 'react';
import LoginForm from '../views/login/LoginForm';

export default function Login() {
    useEffect(() => {
        document.title = 'Login - CyberSec';
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <LoginForm />
        </>
    );
}
