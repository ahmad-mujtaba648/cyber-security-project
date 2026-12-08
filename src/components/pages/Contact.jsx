import { useEffect } from 'react';
import ContactHero from '../views/contact/ContactHero';
import ContactInfo from '../views/contact/ContactInfo';
import ContactForm from '../views/contact/ContactForm';
import Faq from '../views/contact/Faq';

export default function Contact() {

    useEffect(() => {
        document.title = 'Contact - CyberSec';
        window.scrollTo(0, 0);
    }, []);

    return (
        <>
            <ContactHero />
            <ContactInfo />
            <ContactForm />
            <Faq />
        </>
    );
}