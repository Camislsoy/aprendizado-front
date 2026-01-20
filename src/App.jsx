import React from 'react'
import LoginForm from './components/LoginForm'
import Dashboard from './components/Dashboard'
import { useState } from 'react'

const App = () => {
const [logado, setLogado] = useState(false)

  return (
    <div className='d-flex container justify-content-center align-items-center vh-100'>
  {logado ? <Dashboard setLogado={setLogado} /> 
  : <LoginForm setLogado={setLogado} />}
    
    </div>
  )
}

export default App