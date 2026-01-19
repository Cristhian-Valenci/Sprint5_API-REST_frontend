// src/components/cocktails/CocktailModal.jsx
import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

export function CocktailModal({ cocktail, ingredients, onClose, onSave }) {
  const normalizeUnit = (unit) => {
    const validUnits = ['cl', 'ml', 'oz', 'dash', 'units', 'tablespoons'];
    if (validUnits.includes(unit)) return unit;
    
    const unitMap = {
      'g': 'units',
      'gramos': 'units',
      'unidad': 'units',
      'unidades': 'units',
      'cucharada': 'tablespoons',
      'cucharadas': 'tablespoons',
      'tbsp': 'tablespoons'
    };
    
    return unitMap[unit?.toLowerCase()] || 'ml';
  };

  const [formData, setFormData] = useState({
    name: cocktail?.name || '',
    description: cocktail?.description || '',
    elaboration_method: cocktail?.elaboration_method || '',
    ingredients: cocktail?.ingredients?.map(ing => ({
      ingredient_id: ing.id,
      amount: ing.amount || '',
      unit: normalizeUnit(ing.unit) || 'ml'
    })) || [],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    const cleanedData = {
      name: formData.name,
      description: formData.description,
      elaboration_method: formData.elaboration_method,
      ingredients: formData.ingredients.map(ing => ({
        ingredient_id: ing.ingredient_id,
        amount: ing.amount,
        unit: ing.unit
      }))
    };
    
    const result = await onSave(cleanedData);
    
    if (!result) {
      setError('Error al guardar el cóctel');
    }
    
    setLoading(false);
  };

  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { ingredient_id: '', amount: '', unit: 'ml' }],
    });
  };

  const updateIngredient = (index, field, value) => {
    const updated = [...formData.ingredients];
    updated[index][field] = value;
    setFormData({ ...formData, ingredients: updated });
  };

  const removeIngredient = (index) => {
    const updated = formData.ingredients.filter((_, i) => i !== index);
    setFormData({ ...formData, ingredients: updated });
  };

  return (
    <div className="fixed inset-0 bg-green-900 bg-opacity-40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">
              {cocktail ? 'Editar Cóctel' : 'Nuevo Cóctel'}
            </h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-6 h-6" />
            </button>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-green-700 font-semibold mb-2">Nombre *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-green-700 font-semibold mb-2">Descripción</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                rows="3"
              />
            </div>

            <div className="mb-4">
              <label className="block text-green-700 font-semibold mb-2">Método de Elaboración</label>
              <textarea
                value={formData.elaboration_method}
                onChange={(e) => setFormData({ ...formData, elaboration_method: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                rows="4"
              />
            </div>

            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-green-700 font-semibold">Ingredientes</label>
                <button
                  type="button"
                  onClick={addIngredient}
                  className="text-green-700 hover:text-green-800 flex items-center font-semibold"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Agregar
                </button>
              </div>

              {formData.ingredients.map((ing, index) => (
                <div key={index} className="flex gap-2 mb-2">
                  <select
                    value={ing.ingredient_id || ing.id}
                    onChange={(e) => updateIngredient(index, 'ingredient_id', e.target.value)}
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  >
                    <option value="">Seleccionar ingrediente</option>
                    {ingredients.map((ingredient) => (
                      <option key={ingredient.id} value={ingredient.id}>
                        {ingredient.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Cantidad"
                    value={ing.amount}
                    onChange={(e) => updateIngredient(index, 'amount', e.target.value)}
                    className="w-24 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  />
                  <select
                    value={ing.unit}
                    onChange={(e) => updateIngredient(index, 'unit', e.target.value)}
                    className="w-32 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                  >
                    <option value="cl">cl</option>
                    <option value="ml">ml</option>
                    <option value="oz">oz</option>
                    <option value="dash">dash</option>
                    <option value="units">units</option>
                    <option value="tablespoons">tablespoons</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => removeIngredient(index)}
                    className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 disabled:opacity-50"
              >
                {loading ? 'Guardando...' : 'Guardar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}