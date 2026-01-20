import React from 'react'


const Dashboard = ({ setLogado }) => {
  
  const handleLogout = () => {
    setLogado(false);
  };

  return (
    <div className="card text-bg-success mb-3" >
        
      <div className="card shadow p-4">
      <h1 className='h3 mb-3'>Bem-vindo ao novo sistema!</h1>
      <p className='text-muted mb-4'>Você está em uma área segura do sistema.</p>
      </div>



      <button 
        onClick={handleLogout}
        className='btn btn-danger w-100'
      >
        Sair do Sistema (Logout)
      </button>
    </div>
  )
}

export default Dashboard