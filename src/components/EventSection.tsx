import React from 'react';
import churchImg from '../assets/cr.png';
import molinoImg from '../assets/molino.png';
const EventSection: React.FC = () => {
    return (
        <section className="section">
            <div className="container text-center" >
                <h2>Dónde & Cuándo</h2>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    marginTop: '1rem'
                }}>
                    <div style={{
                        textAlign: 'center',
                        padding: '1rem',
                        border: '1px solid var(--color-white)',
                        borderRadius: '8px',
                        boxShadow: '0 4px 14px 0 rgba(107, 29, 47, 0.08)',
                        alignItems: 'center',
                        display: 'flex',
                        flexDirection: 'column',

                    }}>
                        <img src={churchImg} alt="Fabrica" style={{ width: '200px', height: 'auto', marginBottom: '1.5rem', display: 'block', margin: '0 auto' }} />
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>Ceremonia Religiosa <br />1:00PM</h3>
                        <p style={{ fontFamily: 'var(--font-dsc)', fontWeight: 'bold', fontSize: '1rem', color: 'var(--color-gold)', whiteSpace: 'nowrap' }}>St. Francis of Assisi Catholic Church</p>
                        <p style={{ fontFamily: 'var(--font-tangerine)', fontSize: '1rem' }}>1114 3rd St SE, Rochester, MN 55904</p>

                        <a href="https://maps.app.goo.gl/mhuwX2SRe5rctTeg6" className="btn" style={{
                            minWidth: '20%',
                            width: '40%',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            padding: '12px 12px',
                            backgroundColor: 'transparent',
                            border: '1px solid var(--color-accent)',
                            color: 'var(--color-primary)',
                            boxShadow: '0 4px 14px 0 rgba(107, 29, 47, 0.08)',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                        }}>Ver Mapa</a>

                    </div>


                    <div style={{
                        textAlign: 'center',
                        padding: '1rem',
                        border: '1px solid var(--color-white)',

                        borderRadius: '8px',
                        boxShadow: '0 4px 14px 0 rgba(107, 29, 47, 0.08)',
                        alignItems: 'center',
                        display: 'flex',
                        flexDirection: 'column',

                    }}>
                        <img src={molinoImg} alt="Fabrica" style={{ width: '200px', height: 'auto', marginBottom: '1.5rem', display: 'block', margin: '0 auto' }} />
                        <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem' }}>Recepción <br />5:30PM</h3>
                        <p style={{ fontFamily: 'var(--font-dsc)', fontWeight: 'bold', fontSize: '1rem', color: 'var(--color-gold)', whiteSpace: 'nowrap' }}>Hotel AmercInn by Wyndham Rochester MN</p>

                        <p style={{ fontFamily: 'var(--font-tangerine)', fontSize: '1rem' }}>
                            1625 Broadway Ave S, Rochester, Minnesota 55904
                        </p>


                        <a href="hhttps://maps.app.goo.gl/iMD1v7Xu7yarv1Zp6" className="btn" style={{
                            minWidth: '20%',
                            width: '40%',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            padding: '12px 12px',
                            backgroundColor: 'transparent',
                            border: '1px solid var(--color-accent)',
                            color: 'var(--color-primary)',
                            boxShadow: '0 4px 14px 0 rgba(107, 29, 47, 0.08)',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                        }}>Ver Mapa</a>
                        <br />

                    </div>
                </div>
            </div>
        </section >
    );
};

export default EventSection;
