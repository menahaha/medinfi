import sqlite3

# Connect or create database
conn = sqlite3.connect('medicines.db')
cur = conn.cursor()

# Create tables
cur.execute('''
CREATE TABLE IF NOT EXISTS medicines (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    active_ingredients TEXT NOT NULL
)
''')

cur.execute('''
CREATE TABLE IF NOT EXISTS interactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ingredient1 TEXT NOT NULL,
    ingredient2 TEXT NOT NULL
)
''')

# Insert 20 sample medicines
medicines = [
    ('Crocin', 'aspirin'),
    ('Paracetamol', 'acetaminophen'),
    ('Ibuprofen', 'ibuprofen'),
    ('Aspirin', 'acetylsalicylic acid'),
    ('Amoxicillin', 'amoxicillin'),
    ('Cetirizine', 'cetirizine'),
    ('Loratadine', 'loratadine'),
    ('Metformin', 'metformin'),
    ('Omeprazole', 'omeprazole'),
    ('Simvastatin', 'simvastatin'),
    ('Atorvastatin', 'atorvastatin'),
    ('Warfarin', 'warfarin'),
    ('Azithromycin', 'azithromycin'),
    ('Doxycycline', 'doxycycline'),
    ('Prednisone', 'prednisone'),
    ('Hydrochlorothiazide', 'hydrochlorothiazide'),
    ('Furosemide', 'furosemide'),
    ('Amlodipine', 'amlodipine'),
    ('Captopril', 'captopril'),
    ('Losartan', 'losartan'),
    ('Salbutamol', 'salbutamol')
]

cur.executemany('INSERT OR IGNORE INTO medicines (name, active_ingredients) VALUES (?, ?)', medicines)

# Insert sample interactions
interactions = [
    ('ibuprofen', 'acetylsalicylic acid'),
    ('amoxicillin', 'acetaminophen'),
    ('warfarin', 'aspirin'),
    ('warfarin', 'ibuprofen'),
    ('simvastatin', 'atorvastatin'),
    ('simvastatin', 'grapefruit juice'),
    ('atorvastatin', 'grapefruit juice'),
    ('omeprazole', 'clopidogrel'),
    ('doxycycline', 'antacid'),
    ('azithromycin', 'simvastatin')
]

cur.executemany('INSERT OR IGNORE INTO interactions (ingredient1, ingredient2) VALUES (?, ?)', interactions)

conn.commit()
conn.close()
print("✅ medicines.db created successfully with 20 medicines and sample interactions!")
