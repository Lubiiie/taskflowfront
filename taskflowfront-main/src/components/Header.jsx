import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/Logo1.webp';

const Header = () => {
    const navigate = useNavigate();
    const [hoveredBtn, setHoveredBtn] = useState(null);

    // État de connexion basé sur la présence d'un token
    const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

    // On surveille les changements pour mettre à jour l'affichage
    useEffect(() => {
        const checkAuth = () => {
            setIsLoggedIn(!!localStorage.getItem('token'));
        };

        // On écoute les événements de stockage
        window.addEventListener('storage', checkAuth);

        return () => window.removeEventListener('storage', checkAuth);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token'); // On supprime le jeton
        setIsLoggedIn(false);
        navigate('/'); // On redirige vers l'accueil
    };

    const styles = {
        header: {
            width: '100%',
            backgroundColor: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            height: '70px',
            display: 'flex',
            alignItems: 'center',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
        },
        container: {
            maxWidth: '1200px',
            width: '90%',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        logoWrapper: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
        },
        logoIcon: { height: '40px', width: 'auto' },
        brandName: {
            fontFamily: "'Inter', sans-serif",
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#1A4B7C',
        },
        nav: { display: 'flex', gap: '15px', alignItems: 'center' },
        btnLink: {
            textDecoration: 'none',
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            padding: '8px 20px',
            borderRadius: '6px',
            transition: 'all 0.3s ease',
            fontSize: '0.95rem',
            color: '#1A4B7C',
            border: '1.5px solid #1A4B7C',
            cursor: 'pointer',
        },
        btnPrimary: { backgroundColor: '#2D89C8', color: '#ffffff', border: '1.5px solid #2D89C8' },
        btnPrimaryHover: { backgroundColor: '#1A4B7C', borderColor: '#1A4B7C', transform: 'translateY(-1px)' },
        userArea: { display: 'flex', alignItems: 'center', gap: '20px' },
        userIcon: { cursor: 'pointer' }
    };

    return (
        <header style={styles.header}>
            <div style={styles.container}>
                <Link to="/" style={styles.logoWrapper}>
                    <img src={logo} alt="Logo" style={styles.logoIcon} />
                    <span style={styles.brandName}>TaskFlow</span>
                </Link>

                <nav style={styles.nav}>
                    {isLoggedIn ? (
                        <div style={styles.userArea}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A4B7C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={styles.userIcon}>
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                            <button
                                onClick={handleLogout}
                                style={{
                                    ...styles.btnLink,
                                    ...styles.btnPrimary,
                                    ...(hoveredBtn === 'logout' ? styles.btnPrimaryHover : {})
                                }}
                                onMouseEnter={() => setHoveredBtn('logout')}
                                onMouseLeave={() => setHoveredBtn(null)}
                            >
                                Déconnexion
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" style={styles.btnLink}>Connexion</Link>
                            <Link to="/register" style={{ ...styles.btnLink, ...styles.btnPrimary }}>Inscription</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;