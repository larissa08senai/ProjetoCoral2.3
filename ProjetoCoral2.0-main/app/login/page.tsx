'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email_cliente, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      // Faz a requisição HTTP POST para a rota da API interna
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email_cliente, senha }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('Sucesso! Redirecionando...');
        
        // Salva uma sessão no navegador do usuário
        localStorage.setItem('user_session', JSON.stringify(data.user));
        
        // Redireciona para o painel administrativo
        router.push('/admin');
      } else {
        setStatus(`Erro: ${data.error || 'Credenciais inválidas'}`);
      }
    } catch (error) {
      setStatus('Erro de conexão com o servidor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 flex items-center justify-center p-4 text-gray-800 pt-24">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-blue-600">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">CoralFood</h2>
        
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">E-mail:</label>
            <input 
              type="email" 
              required 
              placeholder="seu-email@exemplo.com"
              className="w-full p-2.5 border rounded bg-white focus:ring-2 focus:ring-blue-500 outline-none transition" 
              value={email_cliente}
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700">Senha:</label>
            <input 
              type="password" 
              required 
              placeholder="••••••••"
              className="w-full p-2.5 border rounded bg-white focus:ring-2 focus:ring-blue-500 outline-none transition" 
              value={senha}
              onChange={(e) => setSenha(e.target.value)} 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 text-white p-2.5 rounded-lg font-semibold hover:bg-blue-700 transition shadow-sm disabled:bg-blue-400 mt-2"
          >
            {loading ? 'Validando no banco...' : 'Entrar'}
          </button>
        </form>

        {status && (
          <div className={`mt-4 p-3 text-sm rounded border font-medium text-center ${
            status.startsWith('Sucesso') 
              ? 'bg-green-50 border-green-200 text-green-800' 
              : 'bg-red-50 border-red-200 text-red-800'
          }`}>
            {status}
          </div>
        )}
      </div>
    </main>
  );
}