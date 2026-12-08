import { useEffect } from 'react';
import AboutHero from '../views/about/AboutHero';
import Mission from '../views/about/Mission';
import Stats from '../views/about/Stats';

export default function About() {
    useEffect(() => {
        document.title = 'About - CyberSec';
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <AboutHero />
            <Mission />
            <Stats />
        </>
    );
}
