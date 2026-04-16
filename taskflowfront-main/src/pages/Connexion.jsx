import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Connexion = () => {
    const navigate = useNavigate();
    const [hoveredBtn, setHoveredBtn] = useState(false);
    const [hoveredForgot, setHoveredForgot] = useState(false);
    const [hoveredRegister, setHoveredRegister] = useState(false);

    // États pour le formulaire
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const styles = {
        main: {
            backgroundColor: '#f8fafc',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '40px 20px',
            minHeight: 'calc(100vh - 270px)',
            fontFamily: "'Inter', sans-serif",
        },
        card: {
            backgroundColor: '#ffffff',
            maxWidth: '450px',
            width: '100%',
            padding: '40px',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
            textAlign: 'center',
            border: '1px solid #e2e8f0',
            marginTop: '20px',
        },
        title: { fontSize: '2.2rem', color: '#1A4B7C', fontWeight: 800, marginBottom: '10px' },
        subtitle: { color: '#64748b', fontSize: '0.95rem', marginBottom: '35px' },
        form: { display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' },
        inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
        label: { fontSize: '0.9rem', fontWeight: 600, color: '#334155' },
        input: {
            padding: '12px 15px',
            borderRadius: '6px',
            border: '1px solid #e2e8f0',
            backgroundColor: '#f8fafc',
            fontSize: '0.95rem',
            outline: 'none',
        },
        forgotLinkContainer: { textAlign: 'right', marginTop: '-10px' },
        forgotLink: {
            fontSize: '0.85rem',
            color: hoveredForgot ? '#2D89C8' : '#64748b',
            textDecoration: hoveredForgot ? 'underline' : 'none',
            cursor: 'pointer',
        },
        submitBtn: {
            backgroundColor: hoveredBtn ? '#1A4B7C' : '#2D89C8',
            color: '#ffffff',
            padding: '14px',
            borderRadius: '6px',
            border: 'none',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            marginTop: '10px',
            transform: hoveredBtn ? 'translateY(-2px)' : 'none',
        },
        dividerContainer: { display: 'flex', alignItems: 'center', margin: '30px 0', color: '#cbd5e1' },
        line: { flex: 1, height: '1px', backgroundColor: '#e2e8f0' },
        orText: { padding: '0 15px', fontSize: '0.85rem' },
        footerText: { fontSize: '0.95rem', color: '#64748b' },
        registerLink: {
            color: hoveredRegister ? '#2D89C8' : '#1A4B7C',
            fontWeight: 700,
            textDecoration: hoveredRegister ? 'underline' : 'none',
        }
    };

    return (
        <>
            <Header />
            <main style={styles.main}>
                <div style={styles.card}>
                    <h1 style={styles.title}>Connexion</h1>
                    <p style={styles.subtitle}>Connectez-vous à votre compte TaskFlow</p>
                    <form style={styles.form} onSubmit={handleLogin}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Adresse e-mail</label>
                            <input
                                type="email"
                                placeholder="nom@exemple.com"
                                style={styles.input}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Mot de passe</label>
                            <input
                                type="password"
                                placeholder="••••••••••••"
                                style={styles.input}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <div style={styles.forgotLinkContainer}>
                            <span
                                style={styles.forgotLink}
                                onMouseEnter={() => setHoveredForgot(true)}
                                onMouseLeave={() => setHoveredForgot(false)}
                            >
                                Mot de passe oublié ?
                            </span>
                        </div>
                        <button
                            type="submit"
                            style={styles.submitBtn}
                            onMouseEnter={() => setHoveredBtn(true)}
                            onMouseLeave={() => setHoveredBtn(false)}
                        >
                            Se connecter
                        </button>
                    </form>
                    <div style={styles.dividerContainer}>
                        <div style={styles.line}></div>
                        <span style={styles.orText}>ou</span>
                        <div style={styles.line}></div>
                    </div>
                    <p style={styles.footerText}>
                        Vous n'avez pas de compte ?{' '}
                        <Link
                            to="/register"
                            style={styles.registerLink}
                            onMouseEnter={() => setHoveredRegister(true)}
                            onMouseLeave={() => setHoveredRegister(false)}
                        >
                            Créer un compte
                        </Link>
                    </p>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Connexion;