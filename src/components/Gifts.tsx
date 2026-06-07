import React from 'react';
import GiftImg from '../assets/gift.png';
const Gifts: React.FC = () => {
    return (
        <section className="section" style={{ backgroundColor: 'var(--color-off-white)' }}>
            <div className="container text-center" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>

                <img
                    src={GiftImg}
                    alt="Wedding Banner"
                    style={{
                        width: '150px',
                        height: 'auto',
                        objectFit: 'cover',
                    }}
                />

                <h2 style={{ marginTop: '2rem' }}>Mesa de Regalos</h2>


                <p style={{ maxWidth: '600px', margin: '0 auto 2rem', fontFamily: '' }}>
                    Su presencia es nuestro mejor regalo, pero si desean tener un detalle con nosotros,
                    les compartimos nuestras opciones.
                </p>

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '2rem',
                    flexWrap: 'wrap'
                }}>
                    {/* <a
                        href="https://mesaderegalos.liverpool.com.mx/milistaderegalos/51832885"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        style={{
                            minWidth: '100px',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            padding: '12px 24px',
                            backgroundColor: 'transparent',
                            border: '1px solid var(--color-accent)',
                            color: 'var(--color-primary)',
                            boxShadow: '0 4px 14px 0 rgba(107, 29, 47, 0.08)',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                        }}
                    >
                        Liverpool
                    </a> */}
 
                    <a
                        href="https://www.amazon.com.mx/wedding/guest-view/3JLOHI285NF52"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        style={{
                            minWidth: '100px',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            padding: '12px 24px',
                            backgroundColor: 'var(--color-primary)',
                            border: '1px solid var(--color-primary)',
                            color: '#fff',
                            boxShadow: '0 4px 14px 0 rgba(107, 29, 47, 0.12)',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                        }}
                    >
                        Lista de regalos
                    </a>
                </div>
                {/* <div>
                    <br />
                    <br />

                    <h2>Transferencia bancaria</h2>
                    <p>{bankDetails.bank}</p>
                    <p>{bankDetails.holder}</p>
                    <p>{bankDetails.clabe}</p>
                    <p>{bankDetails.account}</p>
                </div> */}
            </div>
        </section>
    );
};

export default Gifts;
