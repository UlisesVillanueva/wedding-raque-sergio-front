import { useState, useEffect } from 'react';
import Hero from './Hero';
import Countdown from './Countdown';
import EventSection from './EventSection';
import Gifts from './Gifts';
import DressCode from './DressCode';
import RSVP from './RSVP';
// import NoChildren from './NoChildren';
import FloralBackground from './FloralBackground';
import FloralDivider from './FloralDivider';
import Envelope from './Envelope';
import bannerImg from '../assets/banner.png';
import MusicPlayer from './MusicPlayer';
import RevealOnScroll from './RevealOnScroll';
import { db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Guest } from '../types';
// import Timeline from './Timeline';
import letrasImg from '../assets/letras.png';
import timelineImg from '../assets/timeline.svg';

function Invitation() {
    const [isInvitationOpen, setIsInvitationOpen] = useState(false);
    const [guest, setGuest] = useState<Guest | null>(null);
    const [guestId, setGuestId] = useState<string | null>(null);

    useEffect(() => {
        const fetchGuest = async () => {
            const params = new URLSearchParams(window.location.search);
            const id = params.get('id') || params.get('f');

            const guest = localStorage.getItem('guest');
            if (id) {
                setGuestId(id);
                try {
                    if (guest) {
                        const guestJSON = JSON.parse(guest);
                        if (guestJSON.name === id) {
                            setGuest(guestJSON);
                            return;
                        }

                    }

                    const docRef = doc(db, 'guests', id);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        setGuest(docSnap.data() as Guest);
                        if (docSnap.data().confirmed === true) {
                            localStorage.setItem('guest', JSON.stringify(docSnap.data()));
                        }
                    }
                } catch (error) {
                    console.error("Error fetching guest:", error);
                }
            }

        };

        fetchGuest();
    }, []);


    return (
        <>
            {!isInvitationOpen && <Envelope onOpen={() => setIsInvitationOpen(true)} guest={guest} />}

            {isInvitationOpen && (
                <div className="fade-in" style={{ animation: 'fadeIn 1.5s ease-in-out' }}>
                    <FloralBackground />
                    <Hero />
                    <RevealOnScroll>
                        <div style={{ display: 'flex', justifyContent: 'center', padding: '2rem' }}>
                            <img
                                src={letrasImg}
                                alt="UYMM Logo"
                                style={{
                                    width: window.innerWidth > 900 ? '60%' : '90%',
                                    height: 'auto',

                                }}
                            />
                        </div>

                    </RevealOnScroll>
                    <RevealOnScroll>
                        <Countdown />
                    </RevealOnScroll>
                    <FloralDivider />
                    <RevealOnScroll>
                        <section className="section center" style={{ padding: '1rem 1rem' }}>
                            <div className="container center" style={{ display: 'flex', textAlign: 'center', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>

                                <p style={{ fontSize: '1rem', color: 'var(--color-gold)', width: '80%' }}></p>
                                <img
                                    src={bannerImg}
                                    alt="Wedding Banner"
                                    style={{
                                        width: '100%',
                                        maxWidth: '900px',
                                        height: 'auto',
                                        objectFit: 'cover',
                                    }}
                                />

                            </div>
                        </section>
                    </RevealOnScroll>

                    <FloralDivider />

                    <RevealOnScroll>
                        <MusicPlayer />
                    </RevealOnScroll>

                    <FloralDivider />





                    <RevealOnScroll>
                        <EventSection />
                    </RevealOnScroll>


                    <RevealOnScroll>
                        <RSVP guestt={guest} guestId={guestId} />
                    </RevealOnScroll>

                    <FloralDivider />



                    <footer style={{ padding: '2rem', textAlign: 'center', fontSize: '0.8rem', color: '#888' }}>
                        <p>&copy; 2026 Raquel & Sergio.</p>
                    </footer>
                </div>
            )
            }
        </ >
    );
}

export default Invitation;
