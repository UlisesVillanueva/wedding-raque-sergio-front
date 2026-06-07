import React from 'react';
import dressCodeImg from '../assets/dc.svg';

const DressCode: React.FC = () => {
    return (
        <section className="section text-center">
            <div className="container">
                <h2>Código de Vestimenta</h2>
                <div style={{ marginTop: '0rem' }}>
                    {/* Simple textual representation or icon placeholder */}

                    <img src={dressCodeImg} alt="Dress Code" style={{ width: '150px', height: 'auto', marginBottom: '1rem', display: 'block', margin: '0 auto' }} />


                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
                        <div style={{ textAlign: 'center', minWidth: '150px' }}>
                            <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: '0.1em' }}>Mujeres</span>
                            <p style={{ fontSize: '1rem', margin: 0 }}>Vestido largo</p>
                        </div>

                        <div style={{ textAlign: 'center', minWidth: '150px' }}>
                            <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: '0.1rem' }}>Hombres</span>
                            <p style={{ fontSize: '1rem', margin: 0 }}>Traje o camisa y pantalón de vestir</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* <div className="container" style={{ marginTop: '3rem' }}>
                <p style={{ fontSize: '1rem', color: 'var(--color-text)', marginBottom: '1.5rem' }}>
                    Favor de evitar estos colores porque son especialmente para las damas y caballeros de honor:
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
                    {['#3B4D16', '#556B2F', '#6B8E23', '#808000', '#708238', '#A9BA9D'].map((color, index) => (
                        <div
                            key={index}
                            style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                backgroundColor: color,
                                border: '1px solid #ccc'
                            }}
                        />
                    ))}
                </div>
            </div> */}
        </section>
    );
};

export default DressCode;
