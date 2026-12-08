import { useEffect } from 'react';
import Hero from '../views/home/Hero';
import Features from '../views/home/Features';
import AnalystProfile from '../views/home/AnalystProfile';
import IncidentManager from '../views/home/IncidentManager';
import ThreatFeed from '../views/home/ThreatFeed';

export default function Home() {

    useEffect(() => {
        document.title = 'Home - CyberSec';
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <Hero />
            <Features />
            <AnalystProfile />
            <IncidentManager />
            <ThreatFeed />
        </>
    );
}