import { useEffect } from 'react';
import SignupForm from '../views/signup/SignupForm';

export default function Signup() {
    useEffect(() => {
        document.title = 'Signup - CyberSec';
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <SignupForm />
        </>
    );
}
