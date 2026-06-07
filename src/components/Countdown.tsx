import React, { useState, useEffect } from 'react';
import { differenceInSeconds } from 'date-fns';

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

const Countdown: React.FC = () => {
    const targetDate = new Date('2026-07-18T13:00:00');

    const calculateTimeLeft = (): TimeLeft => {
        const now = new Date();
        const diff = differenceInSeconds(targetDate, now);

        if (diff <= 0) {
            return { days: 0, hours: 0, minutes: 0, seconds: 0 };
        }

        return {
            days: Math.floor(diff / (3600 * 24)),
            hours: Math.floor((diff % (3600 * 24)) / 3600),
            minutes: Math.floor((diff % 3600) / 60),
            seconds: diff % 60
        };
    };

    const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <div className="section text-center" style={{ backgroundColor: 'var(--color-off-white)' }}>
            <div className="container">
                <h2>NOS VEMOS EN</h2>
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '2rem',
                    flexWrap: 'wrap'
                }}>
                    {Object.entries(timeLeft).map(([unit, value]) => (
                        <div key={unit} style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            whiteSpace: 'nowrap'
                        }}>
                            <span style={{
                                fontSize: '4rem',
                                fontWeight: '200',
                                color: 'var(--color-olive)',
                                fontFamily: 'var(--font-heading)',

                            }}>{value}</span>
                            <span style={{
                                textTransform: 'uppercase',
                                letterSpacing: '2px',
                                fontSize: '0.9rem',
                                whiteSpace: 'nowrap',
                                fontFamily: 'var(--font-heading)'
                            }}>{unit.replace('days', 'DÍAS').replace('hours', 'HORAS').replace('minutes', 'MINS').replace('seconds', 'SEGS')}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Countdown;
