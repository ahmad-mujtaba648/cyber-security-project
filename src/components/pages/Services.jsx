import { useEffect } from 'react';
import ServicesHero from '../views/services/ServicesHero';
import ServicesGrid from '../views/services/ServicesGrid';
import SecurityApproach from '../views/services/SecurityApproach';
import Industries from '../views/services/Industries';
import CallToAction from '../views/services/CallToAction';

export default function Services() {
    useEffect(() => {
        document.title = 'Services - CyberSec';
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <ServicesHero />
            <ServicesGrid />
            <SecurityApproach />
            <Industries />
            <CallToAction />
        </>
    );
}
