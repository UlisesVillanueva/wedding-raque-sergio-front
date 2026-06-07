import React, { useState, useRef } from 'react';

const MusicPlayer: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <section className="section text-center" style={{ padding: '2rem 1rem', paddingBottom: '0' }}>
            <div className="container">
                <h3 style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--color-olive)',
                    fontSize: '2.5rem',

                }}>
                    Nuestra Canción
                </h3>

                <div
                    onClick={togglePlay}
                    style={{
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--color-olive)',
                        color: 'var(--color-white)',
                        boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
                        transition: 'transform 0.2s ease',
                        margin: '1rem auto'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                >
                    {isPlaying ? (
                        // Pause Icon
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="6" y="4" width="4" height="16"></rect>
                            <rect x="14" y="4" width="4" height="16"></rect>
                        </svg>
                    ) : (
                        // Play Icon
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '4px' }}>
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                        </svg>
                    )}
                </div>

                <p style={{ fontSize: '0.9rem', marginTop: '0.5rem', fontStyle: 'italic', opacity: 0.8 }}>
                    {isPlaying ? 'Reproduciendo...' : 'Dale play'}
                </p>

                {/* TODO: Place your audio file in the public folder or imports, and update the src below */}
                <audio ref={audioRef} src="/pfavorita.mp3" loop />
            </div>
        </section>
    );
};

export default MusicPlayer;
