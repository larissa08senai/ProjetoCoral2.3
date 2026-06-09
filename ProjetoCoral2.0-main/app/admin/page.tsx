'use client'
import { useState, useEffect } from "react";
import Link from "next/link";

export default function AdminPage(){
    const [mensagem, setMensagem]= useState([]);
    const [formData, setFormData]= useState({nome_cliente: '', email_cliente:'', assunto: '', mensagem: ''});
    const [editingId, setEditingId]= useState<number | null>(null);
    const [status, setStatus]= useState('');

    useEffect(() =>{
        fetchMensagem();
    }, []);

    const fetchMensagem = async () => {
        try {
            const response = await fetch('/api/mensagem');
            const data = await response.json();
            if (response.ok) {
                setMensagem(data);
            }else{
                setStatus('Erro ao carregar dados: $ {data.error}');
            }
        }catch (error){
            setStatus('Erro de conexão ao buscar registros');
        }
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        setStatus('Processando...');

        const url = 'api/mensagem';
        const method = editingId ? 'PUT' : 'POST';

        const dadosParaEnviar = editingId ? {id: editingId, ...formData}: formData;

        try {
            const response = await fetch(url, {
                method: method,
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(dadosParaEnviar),
            });
            if (response.ok) {
                setStatus(editingId ? 'Registro atualizado com sucesso' : 'Novo registro adicionado!');
                setFormData({nome_cliente: '', email_cliente: '',  assunto: '', mensagem: ''});
                setEditingId(null);
                fetchMensagem();
            }else{
                const data = await response.json();
                setStatus('Erro de conexão ao salvar');
            }
        }catch(error){
            setStatus('Erro ao salvar');
        }
    };

    const handleEditClick = (mensagem: any) => {
        setEditingId(mensagem.id);
        setFormData({
            nome_cliente: mensagem.nome_cliente || '',
            email_cliente: mensagem.email_cliente || '',
            assunto: mensagem.assunto || '',
            mensagem: mensagem.mensagem || ''
        });
        setStatus(`Editado o registro #${mensagem.id}`);
    };

    const handleDelete = async (id: any) => {
        if (!confirm('Tem certeza que deseja excluir este contato')) return;

        try {
            const response = await fetch('/api/mensagem', {
                method: 'DELETE',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({id})
            });

            if (response.ok) {
                setStatus('Mensagem excluída com sucesso!');
                fetchMensagem();
                if (editingId === id) handleCancelEdit();
            } else {
                const data = await response.json();
                setStatus(`Erro de exclusão: ${data.error}`);
            }
        } catch (error) {
            setStatus('Erro de conexão');
        }
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setFormData({nome_cliente: '', email_cliente: '', assunto: '', mensagem: ''});
        setStatus('');
    };

    return (
        <main className="min-h-screen bg-gray-100 p-8 pt-28 text-gray-800">
            <div className="max-w-6x1 mx-auto">
                {/* FORMULARIO DE EDIÇÃO */}
                {editingId && (
                    <div className="bg-white p-6 rounded-lg shadow-md mb-8 max-w-xl">
                        <h2 className="text-xl font-bold mb-4 text-amber-600"> Editar Registro #{editingId}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Nome:</label>
                                <input
                                    type="text"
                                    required className="w-full p-2 border rounded"
                                    value={formData.nome_cliente}
                                    onChange={(e) => setFormData({...formData, nome_cliente: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email:</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full p-2 border rounded"
                                    value={formData.email_cliente}
                                    onChange={(e) => setFormData({...formData, email_cliente: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Assunto:</label>
                                <input
                                    type="text"
                                    className="w-full p-2 border rounded"
                                    value={formData.assunto}
                                    onChange={(e) => setFormData({...formData, assunto: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Mensagem:</label>
                                <textarea
                                    className="w-full p-2 border rounded"
                                    rows={3}
                                    value={formData.mensagem}
                                    onChange={(e) => setFormData({...formData, mensagem: e.target.value})}
                                    placeholder="Digite sua mensagem aqui..."
                                />
                            </div>
                            <div className="flex gap-2">
                                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
                                    Salvar Alterações
                                </button>
                                <button type="button" onClick={handleCancelEdit} className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500">
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                )}
                {/* FEEDBACK DE STATUS */}
                {status && (
                    <div className="mb-4 p-3 bg-blue-50 text-blue-800 rounded-md font-medium text-sm border border-blue-200">
                        {status}
                    </div>
                )}
                {/* LISTAGEM */}
                <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
                    <h2 className="text-xl font-bold mb-4 text-gray-900">Clientes</h2>
                    {mensagem.length === 0 ? (
                        <p className="text-gray-500">Nenhum cliente encontrado.</p>
                    ) : (
                        <table className="w-full border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b bg-gray-50">
                                    <th className="p-2 border-r">ID</th>
                                    <th className="p-2 border-r">Nome</th>
                                    <th className="p-2 border-r">Email</th>
                                    <th className="p-2 border-r">Assunto</th>
                                    <th className="p-2">Mensagem</th>
                                </tr>
                            </thead>
                            <tbody>
                                {mensagem.map((msg: any) => (
                                    <tr key={msg.id} className="border-b hover:bg-gray-50">
                                        <td className="p-2 border-r">{msg.id}</td>
                                        <td className="p-2 border-r">{msg.nome_cliente}</td>
                                        <td className="p-2 border-r">{msg.email_cliente}</td>
                                        <td className="p-2 border-r">{msg.assunto}</td>
                                        <td className="p-2">{msg.mensagem}</td>
                                        <td className="p-2 flex gap-2">
                                            <button onClick={() => handleEditClick(msg)} className="text-xs bg-amber-400 text-white px-2 py-1 rounded hover:bg-amber-500 font-medium transition">
                                                Editar
                                            </button>
                                            <button onClick={() => handleDelete(msg.id)} className="text-xs bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 font-medium transition">
                                                Excluir
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </main>
    );
}