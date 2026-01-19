// src/components/ingredients/IngredientsView.jsx
import React, { useState, useEffect } from 'react';
import { Search, Edit2, Trash2, Utensils } from 'lucide-react';
import { api } from '../../services/api';

export function IngredientsView() {
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    loadIngredients();
  }, []);

  const loadIngredients = async () => {
    setLoading(true);
    const result = await api.getIngredients();
    if (result.ok) {
      setIngredients(result.data);
    }
    setLoading(false);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    
    const result = editingId
      ? await api.updateIngredient(editingId, formData)
      : await api.createIngredient(formData);

    if (result.ok) {
      setFormData({ name: '' });
      setEditingId(null);
      loadIngredients();
    } else {
      setError(result.message || 'Error al guardar el ingrediente');
    }
  };

  const handleEdit = (ingredient) => {
    setEditingId(ingredient.id);
    setFormData({ name: ingredient.name });
  };

  const handleDelete = async (id) => {
    if (confirm('¿Estás seguro de eliminar este ingrediente?')) {
      const result = await api.deleteIngredient(id);
      if (result.ok) {
        loadIngredients();
      } else {
        alert(result.message || 'Error al eliminar el ingrediente');
      }
    }
  };

  const filteredIngredients = ingredients.filter((i) =>
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Ingredientes</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">
          {editingId ? 'Editar Ingrediente' : 'Nuevo Ingrediente'}
        </h2>
        
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        <form onSubmit={handleSave} className="flex gap-4">
          <input
            type="text"
            placeholder="Nombre del ingrediente"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            required
          />
          <button
            type="submit"
            className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800"
          >
            {editingId ? 'Actualizar' : 'Crear'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setFormData({ name: '' });
                setError('');
              }}
              className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
            >
              Cancelar
            </button>
          )}
        </form>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar ingredientes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="mt-4 text-gray-600">Cargando ingredientes...</p>
        </div>
      ) : filteredIngredients.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <Utensils className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 text-lg">No se encontraron ingredientes</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredIngredients.map((ingredient) => (
                <tr key={ingredient.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-gray-600">{ingredient.id}</td>
                  <td className="px-6 py-4 text-gray-800">{ingredient.name}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => handleEdit(ingredient)}
                      className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 mr-2"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(ingredient.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}