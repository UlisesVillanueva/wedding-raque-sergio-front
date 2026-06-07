import floralCorner from '../assets/floral-corner.svg';

const FloralBackground = () => {
    return (
        <div className="floral-background" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            pointerEvents: 'none',
            zIndex: 5,
            overflow: 'hidden'
        }}>
            <img src={floralCorner} style={{
                position: 'absolute',
                top: '-20px',
                left: '-20px',
                width: '180px',
                maxWidth: '30vw',
                opacity: 0.9
            }} alt="" />
            <img src={floralCorner} style={{
                position: 'absolute',
                bottom: '-20px',
                right: '-20px',
                width: '180px',
                maxWidth: '30vw',
                transform: 'rotate(180deg)',
                opacity: 0.9
            }} alt="" />
        </div>
    );
};

export default FloralBackground;
