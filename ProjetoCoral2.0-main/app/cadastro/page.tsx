'use client';
import { useState, type FormEvent} from 'react';

export default function CadastroPage() {
    const [formData, setFormData] = useState({
        nome_cliente: '', 
        email_cliente:'', 
        senha: ''
    });
    const [status, setStatus] = useState('');

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus('Processando...');

        try {
            const response = await fetch('/api/cadastro', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.ok) {
                setStatus('Cadastro realizado com sucesso!');
                setFormData({nome_cliente: '', email_cliente: '', senha: ''});
            } else {
                setStatus(`Erro: ${data.error || 'Falha no cadastro'}`);
            }
        } catch (error) {
            setStatus('Erro de conexão ao cadastrar');
        }
    };

    return (
        <main className="min-h-screen bg-gray-900 flex items-center justify-center p-4 text-gray-800 pt-24">
            <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md border-t-4 border-green-600">
                <h2 className="text-2xl font-bold mb-6 text-center text-gray-900">Cadastro - CoralFood</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Nome Completo:</label>
                        <input
                            type="text"
                            required
                            className="w-full p-2 border rounded"
                            value={formData.nome_cliente}
                            onChange={(e) => setFormData({...formData, nome_cliente: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">E-mail:</label>
                        <input
                            type="email"
                            required
                            className="w-full p-2 border rounded"
                            value={formData.email_cliente}
                            onChange={(e) => setFormData({...formData, email_cliente: e.target.value})}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1 text-gray-700">Senha:</label>
                        <input
                            type="password"
                            required
                            className="w-full p-2 border rounded"
                            value={formData.senha}
                            onChange={(e) => setFormData({...formData, senha: e.target.value})}
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full py-2 px-4 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                    >
                        Cadastrar
                    </button>
                    <button
                        type="button"
                        onClick={() => window.location.href = '/login'}
                        className="w-full py-2 px-4 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
                    >
                        Voltar
                    </button>
                </form>
                <div className="mt-4 text-center text-sm text-gray-600">
                    {status}
                </div>
            </div>
        </main>
    );
}
