import React, { useEffect, useState } from 'react';

function Dashboard({ onLogout, userRole }) {
  const [tab, setTab] = useState('inventory'); // 'inventory' or 'interaction'
  const [medicines, setMedicines] = useState([]);
  const [newMedName, setNewMedName] = useState('');
  const [newMedIngredient, setNewMedIngredient] = useState('');
  const [newMedExpiry, setNewMedExpiry] = useState('');
  const [interactionResult, setInteractionResult] = useState(null);
  const [med1, setMed1] = useState('');
  const [med2, setMed2] = useState('');

  useEffect(() => { fetchMedicines(); }, []);

  const fetchMedicines = () => {
    fetch('http://127.0.0.1:5000/api/medicines')
      .then(res => res.json())
      .then(setMedicines)
      .catch(console.error);
  };

  const handleDeleteMedicine = (id) => {
    if (!window.confirm('Delete this medicine?')) return;
    fetch(`http://127.0.0.1:5000/api/delete_medicine/${id}`, { method: 'DELETE' })
      .then(res => res.json())
      .then(data => {
        alert(data.message);
        fetchMedicines();
      });
  };

  const handleAddMedicine = () => {
    if (!newMedName || !newMedIngredient || !newMedExpiry)
      return alert('All fields are required');
    fetch('http://127.0.0.1:5000/api/add_medicine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newMedName,
        active_ingredients: [newMedIngredient],
        expiry_date: newMedExpiry
      })
    })
      .then(res => res.json())
      .then(data => {
        alert(data.message || data.error);
        fetchMedicines();
        setNewMedName('');
        setNewMedIngredient('');
        setNewMedExpiry('');
      });
  };

  const getExpiryStyle = (date) => {
    const today = new Date();
    const given = new Date(date);
    const diff = (given - today) / (1000 * 3600 * 24);
    if (diff < 0) return { color: '#f44336', fontWeight: 'bold' }; // expired
    if (diff < 30) return { color: '#ff9800', fontWeight: 'bold' }; // expiring soon
    return { color: '#4caf50', fontWeight: 'bold' }; // good
  };

  const renderInventory = () => (
    <div>
      <h2 style={{ borderBottom: '2px solid #333' }}>Inventory</h2>
      <div style={{ marginTop: '20px' }}>
        {medicines.map(med => (
          <div key={med.id} style={{ padding: '15px', background: '#1e1e1e', borderRadius: '10px', marginBottom: '10px' }}>
            <h3>{med.name}</h3>
            <p>Ingredients: {med.activeIngredients.join(', ')}</p>
            <p>Expiry: <span style={getExpiryStyle(med.expiry_date)}>{med.expiry_date}</span></p>
            <button onClick={() => handleDeleteMedicine(med.id)} style={{ background: '#f44336', color: '#000', border: 'none', padding: '6px 12px', borderRadius: '5px', cursor: 'pointer' }}>
              Delete
            </button>
          </div>
        ))}
      </div>

      <h3 style={{ marginTop: '30px' }}>Add Medicine</h3>
      <div style={{ display: 'flex', gap: '10px' }}>
        <input placeholder="Name" value={newMedName} onChange={e => setNewMedName(e.target.value)} />
        <input placeholder="Ingredient" value={newMedIngredient} onChange={e => setNewMedIngredient(e.target.value)} />
        <input type="date" value={newMedExpiry} onChange={e => setNewMedExpiry(e.target.value)} />
        <button onClick={handleAddMedicine}>Add</button>
      </div>
    </div>
  );

  const renderInteraction = () => (
    <div>
      <h2 style={{ borderBottom: '2px solid #333' }}>Interaction Checker</h2>
      <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
        <select value={med1} onChange={e => setMed1(e.target.value)}>
          <option>Select Medicine 1</option>
          {medicines.map(med => <option key={med.id} value={med.name}>{med.name}</option>)}
        </select>
        <select value={med2} onChange={e => setMed2(e.target.value)}>
          <option>Select Medicine 2</option>
          {medicines.map(med => <option key={med.id} value={med.name}>{med.name}</option>)}
        </select>
        <button onClick={() => {
          fetch('http://127.0.0.1:5000/api/check_interaction', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              medicine_names: [med1, med2],
              additional_ingredients: []
            })
          })
            .then(res => res.json())
            .then(setInteractionResult);
        }}>
          Check
        </button>
      </div>
      {interactionResult && (
        <div style={{
          marginTop: '20px',
          padding: '15px',
          borderRadius: '8px',
          color: '#fff',
          backgroundColor: interactionResult.safe ? '#4caf50' : '#f44336'
        }}>
          {interactionResult.message}
        </div>
      )}
    </div>
  );

  return (
    <div style={{ background: '#121212', color: '#e0e0e0', minHeight: '100vh', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1>PharmAlert+ ({userRole})</h1>
        <button onClick={onLogout} style={{ backgroundColor: '#cf6679', border: 'none', padding: '10px 20px', borderRadius: '6px', cursor: 'pointer' }}>Logout</button>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => setTab('inventory')} style={{ flex: 1, padding: '10px', background: tab === 'inventory' ? '#333' : '#1e1e1e', color: '#fff', border: 'none', borderRadius: '6px' }}>Inventory</button>
        <button onClick={() => setTab('interaction')} style={{ flex: 1, padding: '10px', background: tab === 'interaction' ? '#333' : '#1e1e1e', color: '#fff', border: 'none', borderRadius: '6px' }}>Interactions</button>
      </div>

      <div style={{ marginTop: '30px' }}>
        {tab === 'inventory' ? renderInventory() : renderInteraction()}
      </div>
    </div>
  );
}

export default Dashboard;
