import React, { useState } from 'react';

const EmployeeForm = ({ onAdd }) => {
  const [name, setName] = useState('');
  const [position, setPosition] = useState('');
  const [department, setDepartment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !position || !department) return;

    const newEmployee = {
      name,
      position,
      department,
      status: 'actif'
    };
    onAdd(newEmployee);
    setName('');
    setPosition('');
    setDepartment('');
  };

  return (
    <div style={{ marginBottom: '20px', padding: '20px', border: '1px solid #ddd' }}>
      <h2>Ajouter un Nouvel Employé</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Nom: </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Poste: </label>
          <input
            type="text"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Département: </label>
          <input
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            style={{ marginLeft: '10px', padding: '5px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
          Ajouter
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
