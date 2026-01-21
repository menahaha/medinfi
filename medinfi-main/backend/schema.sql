DROP TABLE IF EXISTS medicines;
DROP TABLE IF EXISTS interactions;

CREATE TABLE medicines (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    active_ingredients TEXT NOT NULL
);

CREATE TABLE interactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ingredient1 TEXT NOT NULL,
    ingredient2 TEXT NOT NULL
);
