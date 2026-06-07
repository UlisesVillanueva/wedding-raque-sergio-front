import React, { useState } from 'react';
import envelopeImg from '../assets/sobree.png';
import envelopeBg from '../assets/bg.png';
import { Guest } from '../types';

interface EnvelopeProps {
    onOpen: () => void;
    guest: Guest | null;
}


const Envelope: React.FC<EnvelopeProps> = ({ onOpen, guest }) => {
    const [isOpening, setIsOpening] = useState(false);
    const handleOpen = () => {
        setIsOpening(true);
        setTimeout(() => {
            onOpen();
        }, 800); // Wait for animation
    };

    return (
        <div className={`envelope-overlay ${isOpening ? 'fade-out' : ''}`} style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            backgroundColor: 'var(--color-off-white)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
            transition: 'opacity 0.8s ease-in-out',
            backgroundImage: `url(${envelopeBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
        }}>
            <div className="envelope-container" style={{
                position: 'relative',
                width: '100%',
                maxWidth: '500px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: isOpening ? 'scale(1.1)' : 'scale(1)',
                opacity: isOpening ? 0 : 1,
                transition: 'all 0.8s ease-in-out',
                padding: '1rem',
                cursor: 'pointer',
            }}
                onClick={handleOpen}
            >
                <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center', marginTop: '-7rem' }}>
                    <img src={envelopeImg} alt="Sobre" style={{ width: '100%', height: 'auto', maxWidth: '400px', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))' }} />
                    <div style={{
                        position: 'absolute',
                        top: '60% ',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '70px',
                        height: '70px',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: 'column',
                        fontFamily: 'var(--font-tangerine)',
                        zIndex: 10
                    }}>
                        <p style={{
                            fontSize: '0.85rem',
                            color: '#b5a642',
                            fontFamily: 'var(--font-dsc)',

                            letterSpacing: '0.4em',
                            margin: '0 0 0.2rem 0',
                            fontWeight: 600
                        }}>
                            Para:
                        </p>

                        <h2 style={{ whiteSpace: 'nowrap', fontSize: '1.4rem', color: '#e1d270ff', fontFamily: 'var(--font-heading)', alignItems: 'center', textAlign: 'center', display: 'flex', flexDirection: 'row' }}>{guest?.name}</h2>
                        <p style={{
                            fontSize: '0.7rem',
                            color: '#cfccb5ff',
                            fontFamily: 'var(--font-dsc)',
                            letterSpacing: '0.1em',
                            margin: '0.5rem 0 0 0',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            alignContent: 'center',
                            textAlign: 'center',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',

                        }}>
                            {guest?.passes && (
                                <>
                                    Con mucho cariño, hemos<br />
                                    {guest.passes > 1 ? `reservado (${guest.passes}) pases para ustedes` : 'reservado (1) pase para ti'}
                                </>
                            )}
                        </p>


                        <p style={{
                            marginTop: '1rem',
                            fontSize: '0.7rem',
                            color: '#cfccb5ff',
                            fontFamily: 'var(--font-dsc)',

                            letterSpacing: '0.1em',
                            margin: '0.5rem 0 0 0',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            alignContent: 'center',
                            textAlign: 'center',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',

                        }}>
                            Toca el sobre para abrirlo
                        </p>
                    </div>

                </div>



            </div>
        </div >
    );
};

export default Envelope;
