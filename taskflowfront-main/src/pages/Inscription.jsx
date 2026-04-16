import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Inscription = () => {
    // ÉTATS : Gestion des hovers et de la checkbox
    const [hoveredBtn, setHoveredBtn] = useState(false);
    const [hoveredLogin, setHoveredLogin] = useState(false);
    const [isAccepted, setIsAccepted] = useState(false);

    // ÉTATS : Champs du formulaire
    const [nom, setNom] = useState('');
    const [prenom, setPrenom] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleRegister = async (e) => {
        e.preventDefault();

        // Sécurité avant l'envoi
        if (password !== confirmPassword) {
            alert("Les mots de passe ne correspondent pas !");
            return;
        }

        const userData = { nom, prenom, email, password };

        try {
            const response = await fetch('http://localhost:3000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();

            if (response.ok) {
                // Succès : on stocke le token et on redirige
                localStorage.setItem('token', data.token);
                window.location.href = "/";
            } else {
                // Erreur venant du backend
                alert(data.message || "Erreur lors de l'inscription");
            }
        } catch (error) {
            console.error("Erreur réseau :", error);
            alert("Le serveur ne répond pas. Vérifie qu'il est bien lancé !");
        }
    };

    const styles = {
        main: {
            backgroundColor: '#f8fafc',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '60px 20px',
            minHeight: '80vh',
            fontFamily: "'Inter', sans-serif",
        },
        card: {
            backgroundColor: '#ffffff',
            maxWidth: '500px',
            width: '100%',
            padding: '40px',
            borderRadius: '12px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
            textAlign: 'center',
            border: '1px solid #e2e8f0',
        },
        title: { fontSize: '2.2rem', color: '#1A4B7C', fontWeight: 800, marginBottom: '10px' },
        subtitle: { color: '#64748b', fontSize: '0.95rem', marginBottom: '30px' },
        form: { display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' },
        row: { display: 'flex', gap: '15px' },
        inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 },
        label: { fontSize: '0.9rem', fontWeight: 600, color: '#334155' },
        input: {
            padding: '12px 15px',
            borderRadius: '6px',
            border: '1px solid #e2e8f0',
            backgroundColor: '#f8fafc',
            fontSize: '0.95rem',
            outline: 'none',
        },
        helpText: { fontSize: '0.75rem', color: '#94a3b8', marginTop: '4px', lineHeight: '1.4' },
        checkboxContainer: {
            display: 'flex',
            gap: '12px',
            alignItems: 'flex-start',
            backgroundColor: '#f8fafc',
            padding: '15px',
            borderRadius: '6px',
            marginTop: '10px',
            border: isAccepted ? '1px solid #2D89C8' : '1px solid transparent',
            transition: 'all 0.3s ease',
        },
        checkboxText: { fontSize: '0.85rem', color: '#64748b', lineHeight: '1.5' },
        linkInline: { color: '#2D89C8', textDecoration: 'underline', cursor: 'pointer' },
        submitBtn: {
            backgroundColor: !isAccepted ? '#cbd5e1' : (hoveredBtn ? '#1A4B7C' : '#2D89C8'),
            color: '#ffffff',
            padding: '14px',
            borderRadius: '6px',
            border: 'none',
            fontSize: '1rem',
            fontWeight: 600,
            cursor: !isAccepted ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            marginTop: '10px',
            transform: (isAccepted && hoveredBtn) ? 'translateY(-2px)' : 'none',
        },
        dividerContainer: { display: 'flex', alignItems: 'center', margin: '25px 0', color: '#cbd5e1' },
        line: { flex: 1, height: '1px', backgroundColor: '#e2e8f0' },
        orText: { padding: '0 15px', fontSize: '0.85rem' },
        footerText: { fontSize: '0.95rem', color: '#64748b' },
        loginLink: {
            color: hoveredLogin ? '#2D89C8' : '#1A4B7C',
            fontWeight: 700,
            textDecoration: hoveredLogin ? 'underline' : 'none',
            transition: 'all 0.2s ease',
        }
    };

    return (
        <>
            <Header />
            <main style={styles.main}>
                <div style={styles.card}>
                    <h1 style={styles.title}>Inscription</h1>
                    <p style={styles.subtitle}>Créez votre compte TaskFlow gratuitement</p>

                    <form style={styles.form} onSubmit={handleRegister}>
                        <div style={styles.row}>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Nom</label>
                                <input
                                    type="text" placeholder="Dupont" style={styles.input} required
                                    value={nom} onChange={(e) => setNom(e.target.value)}
                                />
                            </div>
                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Prénom</label>
                                <input
                                    type="text" placeholder="Marie" style={styles.input} required
                                    value={prenom} onChange={(e) => setPrenom(e.target.value)}
                                />
                            </div>
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Adresse e-mail</label>
                            <input
                                type="email" placeholder="nom@exemple.com" style={styles.input} required
                                value={email} onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Mot de passe</label>
                            <input
                                type="password" placeholder="••••••••••••" style={styles.input} required
                                value={password} onChange={(e) => setPassword(e.target.value)}
                            />
                            <span style={styles.helpText}>Min. 12 caractères avec majuscule, minuscule, chiffre et caractère spécial</span>
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Confirmation du mot de passe</label>
                            <input
                                type="password" placeholder="••••••••••••" style={styles.input} required
                                value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>

                        <div style={styles.checkboxContainer}>
                            <input
                                type="checkbox" style={{ marginTop: '4px', cursor: 'pointer' }}
                                checked={isAccepted} onChange={(e) => setIsAccepted(e.target.checked)}
                            />
                            <span style={styles.checkboxText}>
                                J'accepte que mes données personnelles soient collectées conformément au <span style={styles.linkInline}>RGPD</span>
                            </span>
                        </div>

                        <button
                            type="submit" disabled={!isAccepted} style={styles.submitBtn}
                            onMouseEnter={() => isAccepted && setHoveredBtn(true)}
                            onMouseLeave={() => setHoveredBtn(false)}
                        >
                            Créer mon compte
                        </button>
                    </form>

                    <div style={styles.dividerContainer}>
                        <div style={styles.line}></div>
                        <span style={styles.orText}>ou</span>
                        <div style={styles.line}></div>
                    </div>

                    <p style={styles.footerText}>
                        Vous avez déjà un compte ?{' '}
                        <Link
                            to="/login" style={styles.loginLink}
                            onMouseEnter={() => setHoveredLogin(true)}
                            onMouseLeave={() => setHoveredLogin(false)}
                        >
                            Se connecter
                        </Link>
                    </p>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Inscription;