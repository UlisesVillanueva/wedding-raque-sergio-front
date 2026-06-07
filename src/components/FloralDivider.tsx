import floralDivider from '../assets/floral-divider.svg';

const FloralDivider = () => {
    return (
        <div className="floral-divider" style={{
            textAlign: 'center',
            margin: '1rem 0',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
        }}>
            <img src={floralDivider} alt="decoration" style={{
                maxWidth: '350px',
                width: '80%',
                height: 'auto',
                opacity: 0.6
            }} />
        </div>
    );
};

export default FloralDivider;
