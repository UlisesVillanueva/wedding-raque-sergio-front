import React from 'react';

const events = [
    { time: '2:00 PM', title: 'Ceremonia Religiosa', icon: '⛪' },
    { time: '3:30 PM', title: 'Recepción', icon: '🍸' },
    { time: '4:00 PM', title: 'Coctel de Bienvenida', icon: '🥂' },
    { time: '5:00 PM', title: 'Banquete', icon: '🍽️' },
    { time: '6:00 PM', title: 'Protocolo', icon: '🎤' },
    { time: '7:00 PM', title: 'Baile', icon: '💃' },
    { time: '11:00 PM', title: 'Tornaboda', icon: '🌮' },
    { time: '12:00 AM', title: 'Fin del Evento', icon: '👋' },
];

const Timeline: React.FC = () => {
    return (
        <section className="section">
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <h2>Itinerario</h2>

                <div style={{
                    position: 'relative',
                    maxWidth: '800px',
                    width: '100%',
                    padding: '2rem 0'
                }}>
                    {/* Vertical Line */}
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        top: 0,
                        bottom: 0,
                        width: '2px',
                        backgroundColor: 'var(--color-gold)',
                        opacity: 0.3
                    }}></div>

                    {events.map((event, index) => (
                        <div key={index} style={{
                            display: 'flex',
                            justifyContent: index % 2 === 0 ? 'flex-end' : 'flex-start',
                            marginBottom: '2rem',
                            position: 'relative',
                            width: '100%',
                        }}>
                            {/* Dot on the line */}
                            <div style={{
                                position: 'absolute',
                                left: '50%',
                                top: '0',
                                transform: 'translate(-50%, 0)',
                                width: '16px',
                                height: '16px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--color-olive)',
                                border: '3px solid var(--color-white)',
                                boxShadow: '0 0 0 2px var(--color-gold)',
                                zIndex: 2,
                            }}></div>

                            {/* Content Card */}
                            <div style={{
                                width: '45%',
                                padding: '0 1rem',
                                textAlign: index % 2 === 0 ? 'right' : 'left',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: index % 2 === 0 ? 'flex-end' : 'flex-start',
                            }}>
                                <div style={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                    padding: '1rem',
                                    borderRadius: '12px',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                                    border: '1px solid rgba(197, 160, 89, 0.2)',
                                    width: '100%',
                                }}>
                                    <span style={{
                                        fontSize: '2rem',
                                        display: 'block',
                                        marginBottom: '0.5rem',
                                        filter: 'grayscale(0.2)'
                                    }}>{event.icon}</span>
                                    <h3 style={{
                                        fontSize: '1.25rem',
                                        marginBottom: '0.25rem',
                                        color: 'var(--color-olive)',
                                        fontFamily: 'var(--font-heading)'
                                    }}>{event.title}</h3>
                                    <p style={{
                                        color: 'var(--color-gold)',
                                        fontWeight: 'bold',
                                        fontFamily: 'var(--font-dsc)',
                                        margin: 0,
                                        fontSize: '1.1rem'
                                    }}>{event.time}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Timeline;
