import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import hero from '../assets/hero.webp';
import kanbanImg from '../assets/icon_kanban.webp';
import collabImg from '../assets/icon_collab.webp';
import timeImg from '../assets/icon_timer.webp';
import pdfImg from '../assets/icon_pdf.webp';

const Accueil = () => {
    // États pour gérer les hovers
    const [hoveredCard, setHoveredCard] = useState(null);
    const [hoveredBtn, setHoveredBtn] = useState(null);

    const styles = {
        page: {
            fontFamily: "'Inter', sans-serif",
            color: '#334155',
            backgroundColor: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
        },
        hero: {
            padding: '100px 20px',
            minHeight: '450px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#ffffff',
            backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0.4)), url(${hero})`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right center',
            backgroundSize: 'contain',
        },
        heroContent: {
            position: 'relative',
            zIndex: 1,
            maxWidth: '800px',
        },
        heroTitle: {
            fontSize: '3rem',
            fontWeight: 800,
            color: '#1A4B7C',
            marginBottom: '20px',
            maxWidth: '900px',
        },
        heroText: {
            fontSize: '1.2rem',
            color: '#64748b',
            maxWidth: '650px',
            lineHeight: 1.6,
            marginBottom: '30px',
        },
        heroBtnGroup: {
            display: 'flex',
            gap: '15px',
        },
        btnPrimary: {
            backgroundColor: '#2D89C8',
            color: '#ffffff',
            padding: '12px 30px',
            borderRadius: '6px',
            border: 'none',
            fontSize: '1.1rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
        },
        btnPrimaryHover: {
            backgroundColor: '#1A4B7C',
            transform: 'translateY(-2px)',
        },
        btnSecondary: {
            backgroundColor: 'transparent',
            color: '#1A4B7C',
            padding: '12px 30px',
            borderRadius: '6px',
            border: '2px solid #2D89C8',
            fontSize: '1.1rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
        },
        btnSecondaryHover: {
            backgroundColor: '#f4f7f9',
            borderColor: '#1A4B7C',
        },
        featuresSection: {
            padding: '80px 20px',
            textAlign: 'center',
            flex: 1,
        },
        featuresTitle: {
            fontSize: '2.2rem',
            color: '#1A4B7C',
            marginBottom: '50px',
        },
        featuresGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '25px',
            maxWidth: '1200px',
            margin: '0 auto',
        },
        card: {
            padding: '40px 20px',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            border: '1px solid #e2e8f0',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            transition: 'all 0.3s ease',
            cursor: 'pointer',
        },
        cardHover: {
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            transform: 'translateY(-8px)',
            borderColor: '#2D89C8',
        },
        cardIcon: {
            width: '70px',
            height: '70px',
            marginBottom: '20px',
            objectFit: 'contain',
        },
        cardTitle: {
            fontSize: '1.3rem',
            color: '#1A4B7C',
            marginBottom: '15px',
        },
        cardText: {
            fontSize: '0.95rem',
            color: '#64748b',
            lineHeight: 1.5,
        }
    };

    return (
        <div style={styles.page}>
            <Header />
            <main>
                <section style={styles.hero}>
                    <h1 style={styles.heroTitle}>Organisez vos projets avec simplicité</h1>
                    <p style={styles.heroText}>
                        TaskFlow est votre gestionnaire de tâches collaboratif. Créez, partagez et
                        suivez vos projets en temps réel avec votre équipe.
                    </p>
                    <div style={styles.heroBtnGroup}>
                        <button
                            style={{
                                ...styles.btnPrimary,
                                ...(hoveredBtn === 'primary' ? styles.btnPrimaryHover : {})
                            }}
                            onMouseEnter={() => setHoveredBtn('primary')}
                            onMouseLeave={() => setHoveredBtn(null)}
                        >
                            Commencer
                        </button>
                        <button
                            style={{
                                ...styles.btnSecondary,
                                ...(hoveredBtn === 'secondary' ? styles.btnSecondaryHover : {})
                            }}
                            onMouseEnter={() => setHoveredBtn('secondary')}
                            onMouseLeave={() => setHoveredBtn(null)}
                        >
                            En savoir plus
                        </button>
                    </div>
                </section>

                <section style={styles.featuresSection}>
                    <h2 style={styles.featuresTitle}>Fonctionnalités clés</h2>
                    <div style={styles.featuresGrid}>
                        {/* Carte 1 */}
                        <div
                            style={{
                                ...styles.card,
                                ...(hoveredCard === 1 ? styles.cardHover : {})
                            }}
                            onMouseEnter={() => setHoveredCard(1)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <img src={kanbanImg} alt="" style={styles.cardIcon} />
                            <h3 style={styles.cardTitle}>Tableau Kanban</h3>
                            <p style={styles.cardText}>Visualisez vos tâches en colonnes À faire, En cours et Terminé. Déplacez-les par glisser-déposer.</p>
                        </div>
                        {/* Carte 2 */}
                        <div
                            style={{
                                ...styles.card,
                                ...(hoveredCard === 2 ? styles.cardHover : {})
                            }}
                            onMouseEnter={() => setHoveredCard(2)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <img src={collabImg} alt="" style={styles.cardIcon} />
                            <h3 style={styles.cardTitle}>Collaboration</h3>
                            <p style={styles.cardText}>Invitez vos collaborateurs par email et travaillez ensemble en temps réel sur vos projets.</p>
                        </div>
                        {/* Carte 3 */}
                        <div
                            style={{
                                ...styles.card,
                                ...(hoveredCard === 3 ? styles.cardHover : {})
                            }}
                            onMouseEnter={() => setHoveredCard(3)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <img src={timeImg} alt="" style={styles.cardIcon} />
                            <h3 style={styles.cardTitle}>Suivi des temps</h3>
                            <p style={styles.cardText}>Estimez et suivez le temps prévu et réel pour chaque tâche. Optimisez votre productivité.</p>
                        </div>
                        {/* Carte 4 */}
                        <div
                            style={{
                                ...styles.card,
                                ...(hoveredCard === 4 ? styles.cardHover : {})
                            }}
                            onMouseEnter={() => setHoveredCard(4)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >
                            <img src={pdfImg} alt="" style={styles.cardIcon} />
                            <h3 style={styles.cardTitle}>Export PDF</h3>
                            <p style={styles.cardText}>Exportez vos tableaux Kanban en PDF pour les partager ou les archiver facilement.</p>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
};

export default Accueil;