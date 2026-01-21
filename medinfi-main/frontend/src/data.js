// src/data.js

// Mock interaction data: Key is the ingredient, Value is an array of conflicting ingredients
const MOCK_INTERACTIONS = {
    'statin': ['azole antifungal', 'grapefruit juice'],
    'warfarin': ['aspirin', 'NSAID'],
    'antibiotic': ['antacid'],
    'aspirin': ['warfarin', 'NSAID'],
    'nsaid': ['warfarin', 'aspirin'],
};

export const dummyMedicines = [
    {
        id: 1,
        name: 'Insulin Glargine',
        patient: 'Alice Smith',
        dosage: '10 units',
        frequency: 'Daily',
        nextDose: new Date(Date.now() + 60 * 60 * 1000).toISOString(), // 1 hour from now
        stock: 5,
        status: 'Scheduled',
        activeIngredients: ['insulin'],
        expiryDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10), // Expires in 90 days
    },
    {
        id: 2,
        name: 'Aspirin (Low Dose)',
        patient: 'Bob Johnson',
        dosage: '81 mg',
        frequency: 'Daily',
        nextDose: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(), // 3 hours ago (LATE)
        stock: 50,
        status: 'Late',
        activeIngredients: ['aspirin'],
        expiryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10), // Expires in 7 days (IMMINENT EXPIRY)
    },
    {
        id: 3,
        name: 'Simvastatin',
        patient: 'Charlie Brown',
        dosage: '20 mg',
        frequency: 'Weekly',
        nextDose: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 1 day from now
        stock: 12,
        status: 'Scheduled',
        activeIngredients: ['statin'],
        expiryDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10), // Expired 1 day ago (EXPIRED)
    },
    {
        id: 4,
        name: 'Warfarin',
        patient: 'Diana Prince',
        dosage: '5 mg',
        frequency: 'Daily',
        nextDose: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(), // 2 hours from now (IMMINENT DOSE)
        stock: 8, // Low stock (CRITICAL STOCK)
        status: 'Scheduled',
        activeIngredients: ['warfarin'],
        expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10), // Expires in 30 days
    },
];

/**
 * Checks for drug-drug interactions with existing medicines.
 */
export const checkInteractions = (newMedicine, existingMedicines) => {
    if (!newMedicine.activeIngredients || newMedicine.activeIngredients.length === 0) {
        return [];
    }

    const interactions = [];
    const newIngredients = newMedicine.activeIngredients.map(i => i.toLowerCase());

    for (const existingMed of existingMedicines) {
        if (existingMed.id === newMedicine.id) continue; // Skip checking against itself

        const existingIngredients = existingMed.activeIngredients.map(i => i.toLowerCase());

        for (const newIng of newIngredients) {
            // Check conflicts where the new ingredient is the primary key
            if (MOCK_INTERACTIONS[newIng]) {
                for (const conflictIng of MOCK_INTERACTIONS[newIng]) {
                    if (existingIngredients.includes(conflictIng)) {
                        interactions.push(
                            `Alert: ${newMedicine.name} (${newIng}) conflicts with ${existingMed.name} (${conflictIng}).`
                        );
                    }
                }
            }
            // Check conflicts where an existing medicine's ingredient is the primary key
            for (const existingIng of existingIngredients) {
                if (MOCK_INTERACTIONS[existingIng] && MOCK_INTERACTIONS[existingIng].includes(newIng)) {
                    interactions.push(
                        `Alert: ${newMedicine.name} (${newIng}) conflicts with ${existingMed.name} (${existingIng}).`
                    );
                }
            }
        }
    }
    return [...new Set(interactions)]; // Return unique interactions
};


/**
 * Determines the primary alert status for a medicine based on priority.
 */
export const getAlertStatus = (medicine) => {
    const now = Date.now();
    const nextDoseTime = new Date(medicine.nextDose).getTime();
    const expiryTime = new Date(medicine.expiryDate).getTime();
    const thirtyDays = 30 * 24 * 60 * 60 * 1000;
    const fourHours = 4 * 60 * 60 * 1000;

    // 1. EXPIRED (Highest Priority)
    if (expiryTime < now) {
        return 'EXPIRED';
    }

    // 2. LATE DOSE
    if (nextDoseTime < now && now - nextDoseTime > 60 * 60 * 1000) {
        return 'LATE_DOSE';
    }
    
    // 3. CRITICAL STOCK (Low Stock: <= 10)
    if (medicine.stock <= 10) {
        return 'CRITICAL_STOCK';
    }

    // 4. IMMINENT EXPIRY (Expires within 30 days)
    if (expiryTime > now && expiryTime - now < thirtyDays) {
        return 'IMMINENT_EXPIRY';
    }

    // 5. IMMINENT DOSE (Dose due within the next 4 hours)
    if (nextDoseTime > now && nextDoseTime - now < fourHours) {
        return 'IMMINENT_DOSE';
    }

    return 'OK';
};

export const formatDoseTime = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

export const formatExpiryDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};