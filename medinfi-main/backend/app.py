import os
import sqlite3
from flask import Flask, g, request, jsonify, send_from_directory
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__, static_folder='frontend/dist', static_url_path='')
CORS(app)

DATABASE = 'medicines.db'


def get_db():
    if 'db' not in g:
        g.db = sqlite3.connect(DATABASE)
        g.db.row_factory = sqlite3.Row
    return g.db


@app.teardown_appcontext
def close_db(exception):
    db = g.pop('db', None)
    if db:
        db.close()


def check_interactions(ingredients):
    db = get_db()
    conflicts = []
    for i in range(len(ingredients)):
        for j in range(i + 1, len(ingredients)):
            ing1 = ingredients[i].lower().strip()
            ing2 = ingredients[j].lower().strip()
            query = '''
                SELECT 1 FROM interactions WHERE
                (ingredient1 = ? AND ingredient2 = ?) OR
                (ingredient1 = ? AND ingredient2 = ?)
            '''
            cur = db.execute(query, (ing1, ing2, ing2, ing1))
            if cur.fetchone():
                conflicts.append((ing1, ing2))
    return conflicts


# Get all medicines
@app.route('/api/medicines', methods=['GET'])
def get_medicines():
    db = get_db()
    medicines = db.execute('SELECT * FROM medicines').fetchall()
    result = []
    for med in medicines:
        result.append({
            'id': med['id'],
            'name': med['name'],
            'activeIngredients': [i.strip() for i in med['active_ingredients'].split(',')],
            'expiry_date': med['expiry_date']
        })
    return jsonify(result)


# Add new medicine
@app.route('/api/add_medicine', methods=['POST'])
def add_medicine():
    data = request.get_json()
    name = data.get('name')
    active_ingredients = data.get('active_ingredients', [])
    expiry_date = data.get('expiry_date')

    if not name or not active_ingredients or not expiry_date:
        return jsonify({'error': 'Missing required fields'}), 400

    try:
        datetime.strptime(expiry_date, '%Y-%m-%d')
    except ValueError:
        return jsonify({'error': 'Invalid expiry date format, use YYYY-MM-DD'}), 400

    db = get_db()
    cur = db.execute('SELECT 1 FROM medicines WHERE name = ?', (name,))
    if cur.fetchone():
        return jsonify({'error': 'Medicine already exists'}), 409

    db.execute(
        'INSERT INTO medicines (name, active_ingredients, expiry_date) VALUES (?, ?, ?)',
        (name, ','.join(active_ingredients), expiry_date)
    )
    db.commit()
    return jsonify({'message': 'Medicine added successfully'}), 201


# Delete medicine
@app.route('/api/delete_medicine/<int:medicine_id>', methods=['DELETE'])
def delete_medicine(medicine_id):
    db = get_db()
    db.execute('DELETE FROM medicines WHERE id = ?', (medicine_id,))
    db.commit()
    return jsonify({'message': 'Medicine deleted successfully'}), 200


# Check interaction
@app.route('/api/check_interaction', methods=['POST'])
def check_interaction():
    data = request.get_json()
    medicine_names = data.get('medicine_names', [])
    additional_ingredients = data.get('additional_ingredients', [])

    if not isinstance(medicine_names, list) or not isinstance(additional_ingredients, list):
        return jsonify({'error': 'Invalid payload format'}), 400

    db = get_db()
    all_ingredients = []

    if medicine_names:
        placeholders = ','.join('?' for _ in medicine_names)
        query = f'SELECT active_ingredients FROM medicines WHERE name IN ({placeholders})'
        medicines_data = db.execute(query, medicine_names).fetchall()
        for med in medicines_data:
            all_ingredients.extend([i.strip().lower() for i in med['active_ingredients'].split(',')])

    all_ingredients.extend([i.strip().lower() for i in additional_ingredients])
    all_ingredients = list(set(all_ingredients))

    conflicts = check_interactions(all_ingredients)
    if conflicts:
        return jsonify({'safe': False, 'conflicts': conflicts,
                        'message': '⚠️ Interactions found between ingredients.'}), 200

    return jsonify({'safe': True, 'message': 'No interactions found'}), 200


# Serve React frontend files
@app.route('/', defaults={'path': ''})
@app.route('/<path:path>')
def serve_react_app(path):
    if path != "" and os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    else:
        return send_from_directory(app.static_folder, 'index.html')


if __name__ == '__main__':
    app.run(debug=True)
