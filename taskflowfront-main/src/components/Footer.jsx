import React, { useState } from 'react';
import logo from '../assets/Logo2.webp';

const Footer = () => {
    // État pour gérer le survol des liens
    const [hoveredLink, setHoveredLink] = useState(null);

    const styles = {
        footer: {
            backgroundColor: '#0D3366',
            color: '#ffffff',
            padding: '60px 20px 20px 20px',
            marginTop: 'auto',
            fontFamily: "'Inter', sans-serif",
        },
        container: {
            maxWidth: '1100px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '40px',
        },
        brandSection: {
            maxWidth: '300px',
        },
        logoArea: {
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '15px',
        },
        logoImg: {
            height: '45px',
            width: 'auto',
        },
        description: {
            fontSize: '0.95rem',
            lineHeight: '1.5',
            opacity: 0.8,
            margin: 0,
        },
        linksContainer: {
            display: 'flex',
            gap: '80px',
        },
        column: {
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
        },
        columnTitle: {
            fontSize: '1.1rem',
            fontWeight: 700,
            marginBottom: '8px',
            color: '#ffffff',
        },
        link: {
            color: '#ffffff',
            textDecoration: 'none',
            fontSize: '0.9rem',
            opacity: 0.7,
            transition: 'all 0.2s ease',
            display: 'inline-block',
        },
        linkHover: {
            opacity: 1,
            color: '#2D89C8',
        },
        divider: {
            maxWidth: '1100px',
            margin: '40px auto 20px',
            border: 'none',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        },
        copyright: {
            textAlign: 'center',
            fontSize: '0.85rem',
            opacity: 0.6,
            paddingBottom: '10px',
        }
    };

    // Fonction pour appliquer les hovers
    const getLinkStyle = (id) => ({
        ...styles.link,
        ...(hoveredLink === id ? styles.linkHover : {})
    });

    return (
        <footer style={styles.footer}>
            <div style={styles.container}>
                {/* Partie Gauche - Logo + Texte */}
                <div style={styles.brandSection}>
                    <div style={styles.logoArea}>
                        <img src={logo} alt="TaskFlow Logo" style={styles.logoImg} />
                    </div>
                    <p style={styles.description}>
                        Gestionnaire de tâches collaboratif pour équipes performantes.
                    </p>
                </div>

                {/* Partie Droite - Liens */}
                <div style={styles.linksContainer}>
                    <div style={styles.column}>
                        <span style={styles.columnTitle}>Produit</span>
                        <a
                            href="#features"
                            style={getLinkStyle('features')}
                            onMouseEnter={() => setHoveredLink('features')}
                            onMouseLeave={() => setHoveredLink(null)}
                        >
                            Fonctionnalités
                        </a>
                        <a
                            href="#security"
                            style={getLinkStyle('security')}
                            onMouseEnter={() => setHoveredLink('security')}
                            onMouseLeave={() => setHoveredLink(null)}
                        >
                            Sécurité
                        </a>
                    </div>
                    <div style={styles.column}>
                        <span style={styles.columnTitle}>Support</span>
                        <a
                            href="#contact"
                            style={getLinkStyle('contact')}
                            onMouseEnter={() => setHoveredLink('contact')}
                            onMouseLeave={() => setHoveredLink(null)}
                        >
                            Contact
                        </a>
                        <a
                            href="#terms"
                            style={getLinkStyle('terms')}
                            onMouseEnter={() => setHoveredLink('terms')}
                            onMouseLeave={() => setHoveredLink(null)}
                        >
                            CGU
                        </a>
                    </div>
                </div>
            </div>

            <hr style={styles.divider} />

            <div style={styles.copyright}>
                © 2026 TaskFlow - Tous droits réservés
            </div>
        </footer>
    );
};

export default Footer;