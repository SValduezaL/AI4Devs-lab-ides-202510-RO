import React, { useState } from 'react';
import CandidateForm from '../components/CandidateForm';
import './RecruiterDashboard.css';

const RecruiterDashboard: React.FC = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="recruiter-dashboard">
      <div className="dashboard-header">
        <h1>Dashboard del Reclutador</h1>
        <p className="dashboard-subtitle">Sistema de Gestión de Talento (ATS)</p>
      </div>

      {!showForm ? (
        <div className="dashboard-content">
          <div className="dashboard-card">
            <h2>Bienvenido al Sistema ATS</h2>
            <p>Gestiona tus candidatos de manera eficiente</p>
            <button 
              className="btn-primary btn-add-candidate"
              onClick={() => setShowForm(true)}
            >
              ➕ Añadir Nuevo Candidato
            </button>
          </div>
        </div>
      ) : (
        <div className="form-container">
          <button 
            className="btn-secondary btn-back"
            onClick={() => setShowForm(false)}
          >
            ← Volver al Dashboard
          </button>
          <CandidateForm onSuccess={() => setShowForm(false)} />
        </div>
      )}
    </div>
  );
};

export default RecruiterDashboard;

