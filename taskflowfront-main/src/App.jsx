import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Accueil from './pages/Accueil';
import Inscription from './pages/Inscription';
import Connexion from "./pages/Connexion.jsx";

function App() {
    return (
        <div>
            <Routes>
                <Route path="/" element={<Accueil />} />
                <Route path="/register" element={<Inscription />} />
                <Route path="/login" element={<Connexion />} />
            </Routes>
        </div>
    );
}

export default App;