import { useState } from 'react';
import { db } from '../firebase';
import { doc, updateDoc } from 'firebase/firestore';
import { Guest } from '../types';

interface RSVPProps {
    guestt: Guest | null;
    guestId: string | null;
}

const RSVP: React.FC<RSVPProps> = ({ guestt, guestId }) => {

    const [guest, setGuest] = useState<Guest | null>(guestt);
    const [message, setMessage] = useState<string>('');

    const handleRSVP = async (attending: boolean) => {
        if (!guestId || !guest) return;

        try {
            const docRef = doc(db, 'guests', guestId);
            await updateDoc(docRef, {
                confirmed: true,
                attending: attending,
                comment: message // Save the comment
            });
            setGuest({ ...guest, confirmed: true, attending, comment: message, id: guestId });
            localStorage.setItem('guest', JSON.stringify({ ...guest, confirmed: true, attending, comment: message, id: guestId }));

        } catch (error) {
            console.error("Error updating RSVP:", error);
            alert("Hubo un error al enviar tu respuesta. Por favor intenta de nuevo.");
        }
    };

    return (
        <section className="section text-center" style={{ backgroundColor: 'var(--color-olive)', color: 'var(--color-white)' }}>
            <div className="container">
                <h2 style={{ color: 'var(--color-white)' }}>Confirmar Asistencia</h2>

                {guest ? (
                    <>
                        <p style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                            Hola <strong>{guest.name}</strong>
                        </p>

                        {guest.confirmed ? (
                            <div style={{ marginTop: '2rem' }}>
                                <p style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>
                                    {guest.attending
                                        ? "¡Gracias por confirmar tu asistencia! para " + guest.passes + " personas. Nos vemos en la boda."
                                        : "Lamentamos que no puedas acompañarnos. Gracias por avisar."}
                                </p>
                            </div>
                        ) : (
                            <div style={{ marginTop: '2rem' }}>
                                <p style={{ fontSize: '1rem', marginBottom: '1rem' }}>
                                    Con mucho cariño, hemos reservado {guest.passes} {guest.passes === 1 ? 'lugar para ti' : 'lugares para ustedes'}.
                                    ¿Podrás acompañarnos?
                                </p>

                                <div style={{ marginBottom: '1.5rem', maxWidth: '500px', margin: '0 auto 1.5rem auto' }}>
                                    <label htmlFor="comment" style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                                        ¿Quieres dejar algún mensaje para los novios? (Opcional)
                                    </label>
                                    <textarea
                                        id="comment"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        rows={3}
                                        style={{
                                            width: '100%',
                                            padding: '0.5rem',
                                            borderRadius: '4px',
                                            border: '1px solid var(--color-white)',
                                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                            color: 'var(--color-white)',
                                            fontSize: '1rem',
                                            resize: 'vertical'
                                        }}
                                        placeholder="Escribe tu mensaje aquí..."
                                    />
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                                    <button
                                        onClick={() => handleRSVP(true)}
                                        className="btn"
                                        style={{
                                            backgroundColor: 'var(--color-white)',
                                            color: 'var(--color-olive)',
                                            borderColor: 'var(--color-white)',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        ¡Sí, asistiré!
                                    </button>
                                    <button
                                        onClick={() => handleRSVP(false)}
                                        className="btn"
                                        style={{
                                            backgroundColor: 'transparent',
                                            color: 'var(--color-white)',
                                            borderColor: 'var(--color-white)',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        No podré asistir
                                    </button>
                                </div>
                                <div style={{ marginTop: '2rem' }}>
                                    <span style={{
                                        display: 'inline-block',
                                        backgroundColor: '#f47852',
                                        color: 'white',
                                        padding: '0.5rem 1.5rem',
                                        borderRadius: '2rem',
                                        fontSize: '0.85rem',
                                        fontWeight: 800,
                                        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.5px'
                                    }}>
                                        ¡Importante! Agradecemos confirmar asistencia lo más pronto posible.
                                    </span>
                                </div>
                            </div>
                        )}
                    </>
                ) : (
                    <p style={{ marginBottom: '2rem', fontSize: '1.2rem' }}>
                        Esperamos poder contar con tu presencia.
                    </p>
                )}

                <div style={{ marginTop: '3rem', borderTop: '1px solid rgba(255,255,255,0.3)', paddingTop: '2rem' }}>
                    <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>¿Tienes dudas?</p>
                    <a
                        href="https://wa.me/+16124473007?text=Hola%2C%20tengo%20una%20duda%20sobre%20la%20boda%20de%20Raquel%20y%20Sergio"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        style={{
                            backgroundColor: 'transparent',
                            color: 'var(--color-white)',
                            borderColor: 'var(--color-white)',
                            fontSize: '0.9rem',
                            padding: '0.5rem 1rem'
                        }}
                    >
                        Contactar por WhatsApp
                    </a>
                </div>
            </div>
        </section >
    );
};

export default RSVP;
