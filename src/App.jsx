import React, { useState } from 'react';
import './App.css';
import EmployeeForm from './components/EmployeeForm.jsx';
import EmployeeList from './components/EmployeeList.jsx';

const initialEmployees = [
  {
    name: 'Jean Dupont',
    position: 'Développeur Senior',
    department: 'IT',
    status: 'actif'
  },
  {
    name: 'Marie Martin',
    position: 'Responsable RH',
    department: 'Ressources Humaines',
    status: 'actif'
  },
  {
    name: 'Pierre Durand',
    position: 'Designer UX',
    department: 'Design',
    status: 'inactif'
  },
  {
    name: 'Sophie Lefèvre',
    position: 'Chef de Projet',
    department: 'Projets',
    status: 'actif'
  }
];

function App() {
  const [employees, setEmployees] = useState(initialEmployees);

  const handleAddEmployee = (newEmployee) => {
    setEmployees([...employees, newEmployee]);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>Gestion des Profils Employés</h1>
      <EmployeeForm onAdd={handleAddEmployee} />
      <EmployeeList employees={employees} />
    </div>
  );
}

export default App;
