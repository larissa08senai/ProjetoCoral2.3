'use client';
import { useState, type FormEvent } from 'react';

export default function Home() {
  const [formData, setFormData] = useState({
    nome_cliente: '',
    email_cliente: '',
    assunto: '',
    mensagem: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('Enviando...');

    try {
      // Envia os dados para a API interna
      const response = await fetch('/api/mensagem', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('Sucesso!!! Contato cadastrado no Banco de dados.');
        // Limpa o formulário
        setFormData({ nome_cliente: '', email_cliente: '', assunto: '', mensagem: '' });
      } else {
        setStatus(`Erro: ${data.error}`);
      }
    } catch (error) {
      setStatus('Erro de conexão com o servidor.');
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50 text-gray-900">
        <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Formulário de Contato</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium mb-1">Nome:</label>
                <input
                    type="text"
                    required
                    className="w-full p-2 border rounded"
                    value={formData.nome_cliente}
                    onChange={(e) => setFormData({ ...formData, nome_cliente: e.target.value })}
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Email:</label>
                <input
                    type="email"
                    required
                    className="w-full p-2 border rounded"
                    value={formData.email_cliente}
                    onChange={(e) => setFormData({ ...formData, email_cliente: e.target.value })}
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Assunto:</label>
                <input
                    type="text"
                    required
                    className="w-full p-2 border rounded"
                    value={formData.assunto}
                    onChange={(e) => setFormData({ ...formData, assunto: e.target.value })}
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">Mensagem:</label>
                <textarea
                className="w-full p-2 border rounded"
                rows={4}
                value={formData.mensagem}
                onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                />
            </div>
            <button
                type="submit"
                className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
            >
                Enviar 
            </button>
            <button
                type="button"
                onClick={() => window.location.href = '/login'}
                className="w-full py-2 px-4 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
            >
                Voltar
            </button>
        </form>

        {status && (
          <p className="mt-4 text-center text-sm font-semibold text-blue-600">{status}</p>
        )}
      </div>
    </main>
  );
}