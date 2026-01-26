import React, { useState } from 'react';

const LoginForm = ({ setLogado }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setMensagem('');

    const emailCadastrado = 'teste@exemplo.com';
    const senhaCadastrada = '123456';


    if (email === '' || senha === '') {
      setMensagem('Por favor, preencha todos os campos!');
    } else if (email === emailCadastrado && senha === senhaCadastrada) {
      setLogado(true);
    } else {
      setMensagem('Usuário ou senha inválidos');
    }
  };

  return (
    <div className="card shadow p-4 rounded" style={{ width: '350px' }}>
      <h3 className="text-center mb-4">Login</h3>
      <p className="text-muted text-center" style={{ fontSize: '0.9rem' }}>
            Acesso teste:<br />
            Email: <strong>teste@exemplo.com</strong><br />
            Senha: <strong>123456</strong>
        </p>


      <form onSubmit={handleSubmit}>
      
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email / Usuário
          </label>
          <input
            id="email"
            type="email"
            className="form-control"
            placeholder="Digite seu email ou usuário"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

     
        <div className="mb-3">
          <label htmlFor="senha" className="form-label">
            Senha
          </label>
          <input
            id="senha"
            type="password"
            className="form-control"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>

        
        <button type="submit" className="btn btn-success w-100">
          Entrar
        </button>
      </form>

      
      {mensagem && (
        <p className="text-danger text-center mt-3">
          {mensagem}
        </p>
      )}
    </div>
  );
};

export default LoginForm;
