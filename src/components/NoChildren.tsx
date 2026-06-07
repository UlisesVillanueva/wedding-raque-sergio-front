import React from 'react';

const NoChildren: React.FC = () => {
    return (
        <section className="section text-center" style={{ padding: '3rem 1rem' }}>
            <div className="container">
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', color: 'var(--color-olive)', marginBottom: '1rem' }}>
                    Recepción Solo Adultos
                </h3>
                <p style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.2rem', color: '#666' }}>
                    Amamos a sus pequeños, pero queremos que disfruten la fiesta con nosotros.
                    <br />
                    Agradecemos su comprensión.
                </p>
            </div>
        </section>
    );
};

export default NoChildren;
