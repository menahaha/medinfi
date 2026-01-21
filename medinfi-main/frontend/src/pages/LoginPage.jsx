// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, User, Lock, Pill } from 'lucide-react';
import styles from '../styles.module.css'; 

export default function LoginPage({ onLogin }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [role, setRole] = useState('Admin');

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        // Mock login logic: use "admin" / "1234"
        if (username === 'admin' && password === '1234') {
            // FIX: This calls the handleLogin in App.jsx to switch screens
            onLogin(role); 
        } else {
            setError('Invalid credentials. Try "admin" / "1234".');
        }
    };

    const containerVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
    };

    return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#111827' }}>
            <motion.div
                style={{ 
                    position: 'relative',
                    backgroundColor: 'rgba(36, 36, 36, 0.8)', 
                    backdropFilter: 'blur(10px)',
                    padding: '40px',
                    borderRadius: '16px',
                    boxShadow: '0 10px 20px rgba(0, 0, 0, 0.5)',
                    width: '100%',
                    maxWidth: '380px',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'white'
                }}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Pill style={{ width: '40px', height: '40px', color: '#5b21b6', margin: '0 auto 8px' }} />
                    <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: 'white' }}>MediAlert+ Login</h1>
                    <p style={{ color: '#aaa', marginTop: '4px' }}>Access your inventory dashboard</p>
                </div>
                
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    
                    {/* Username Input */}
                    <div style={{ position: 'relative' }}>
                        <User style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', width: '20px', height: '20px', color: '#888' }} />
                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className={styles.inputField}
                            style={{ paddingLeft: '40px' }}
                            required
                        />
                    </div>
                    
                    {/* Password Input */}
                    <div style={{ position: 'relative' }}>
                        <Lock style={{ position: 'absolute', top: '50%', left: '12px', transform: 'translateY(-50%)', width: '20px', height: '20px', color: '#888' }} />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={styles.inputField}
                            style={{ paddingLeft: '40px' }}
                            required
                        />
                    </div>

                    {/* Role Select */}
                    <div>
                        <select
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            className={styles.inputField}
                        >
                            <option value="Admin">Admin</option>
                            <option value="Nurse">Nurse</option>
                            <option value="Pharmacist">Pharmacist</option>
                        </select>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <motion.p
                            style={{ color: '#fca5a5', fontSize: '14px', textAlign: 'center', backgroundColor: 'rgba(69, 10, 10, 0.5)', padding: '8px', borderRadius: '8px' }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            {error}
                        </motion.p>
                    )}

                    {/* Login Button */}
                    <motion.button
                        type="submit"
                        className={styles.primaryButton}
                        style={{ height: '48px' }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <LogIn style={{ width: '20px', height: '20px' }} />
                        <span>Log In</span>
                    </motion.button>
                </form>
            </motion.div>
        </div>
    );
}