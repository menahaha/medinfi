// src/components/MedicineForm.jsx
import React, { useState, useEffect } from 'react';
import styles from '../styles.module.css';

export default function MedicineForm({ currentMedicine, onSubmit, onClose, existingMedicines }) {
    const [name, setName] = useState('');
    const [patient, setPatient] = useState('');
    const [dosage, setDosage] = useState('');
    const [frequency, setFrequency] = useState('');
    const [stock, setStock] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [nextDose, setNextDose] = useState('');
    const [error, setError] = useState('');

    // Populate form when editing
    useEffect(() => {
        if (currentMedicine) {
            setName(currentMedicine.name);
            setPatient(currentMedicine.patient);
            setDosage(currentMedicine.dosage);
            setFrequency(currentMedicine.frequency);
            setStock(currentMedicine.stock);
            setExpiryDate(currentMedicine.expiryDate);
            setNextDose(currentMedicine.nextDose);
            setError('');
        } else {
            // Clear form for new medicine
            setName('');
            setPatient('');
            setDosage('');
            setFrequency('');
            setStock('');
            setExpiryDate('');
            setNextDose('');
            setError('');
        }
    }, [currentMedicine]);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic validation
        if (!name || !patient || !dosage || !frequency || !stock || !expiryDate || !nextDose) {
            setError('All fields are required.');
            return;
        }

        // Check for duplicate medicine name for the same patient (only when adding new)
        const isDuplicate = existingMedicines.some(
            med => med.name.toLowerCase() === name.toLowerCase() && med.patient.toLowerCase() === patient.toLowerCase() && med.id !== (currentMedicine?.id || 0)
        );

        if (isDuplicate) {
            setError(`Medicine "${name}" already exists for patient "${patient}".`);
            return;
        }

        // Construct medicine object
        const medicineData = {
            id: currentMedicine?.id || null,
            name,
            patient,
            dosage,
            frequency,
            stock: Number(stock),
            expiryDate,
            nextDose,
        };

        onSubmit(medicineData);

        // Clear form
        if (!currentMedicine) {
            setName('');
            setPatient('');
            setDosage('');
            setFrequency('');
            setStock('');
            setExpiryDate('');
            setNextDose('');
        }

        onClose();
    };

    return (
        <form className={styles.formContainer} onSubmit={handleSubmit}>
            <h2 style={{ marginBottom: '16px', color: '#f0f0f0' }}>
                {currentMedicine ? 'Edit Medicine' : 'Add New Medicine'}
            </h2>

            {error && <p style={{ color: '#f87171', marginBottom: '12px' }}>{error}</p>}

            <input
                type="text"
                placeholder="Medicine Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={styles.inputField}
            />
            <input
                type="text"
                placeholder="Patient Name"
                value={patient}
                onChange={(e) => setPatient(e.target.value)}
                className={styles.inputField}
            />
            <input
                type="text"
                placeholder="Dosage (e.g., 10mg)"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className={styles.inputField}
            />
            <input
                type="text"
                placeholder="Frequency (e.g., Once daily)"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className={styles.inputField}
            />
            <input
                type="number"
                placeholder="Stock"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className={styles.inputField}
            />
            <input
                type="date"
                placeholder="Expiry Date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className={styles.inputField}
            />
            <input
                type="datetime-local"
                placeholder="Next Dose"
                value={nextDose}
                onChange={(e) => setNextDose(e.target.value)}
                className={styles.inputField}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                <button
                    type="button"
                    onClick={onClose}
                    style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: '#444', color: '#fff', border: 'none', cursor: 'pointer' }}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    style={{ padding: '8px 16px', borderRadius: '8px', backgroundColor: '#5b21b6', color: '#fff', border: 'none', cursor: 'pointer' }}
                >
                    {currentMedicine ? 'Update' : 'Add'}
                </button>
            </div>
        </form>
    );
}
