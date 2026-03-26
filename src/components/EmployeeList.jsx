import React from 'react';
import EmployeeCard from './EmployeeCard.jsx';

const EmployeeList = ({ employees }) => {
  return (
    <div>
      <h2>Liste des Employés</h2>
      {employees.length === 0 ? (
        <p>Aucun employé trouvé.</p>
      ) : (
        employees.map((employee, index) => (
          <EmployeeCard key={index} employee={employee} />
        ))
      )}
    </div>
  );
};

export default EmployeeList;
