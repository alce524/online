import React from 'react';

const EmployeeCard = ({ employee }) => {
  return (
    <div style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px', borderRadius: '4px' }}>
      <h3>{employee.name}</h3>
      <p><strong>Poste:</strong> {employee.position}</p>
      <p><strong>Département:</strong> {employee.department}</p>
      <p><strong>Statut:</strong> <span style={{ color: employee.status === 'actif' ? 'green' : 'red' }}>{employee.status}</span></p>
    </div>
  );
};

export default EmployeeCard;
