// src/components/profile/ProfileView.jsx
import React, { useState } from 'react';
import { User, Edit2, Trash2, ArrowLeft } from 'lucide-react';
import { api } from '../../services/api';

export function ProfileView({ user, onLogout, onBack }) {
  const [editingField, setEditingField] = useState(null); // 'name', 'email', 'password'
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    password: '',
    password_confirmation: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleUpdateField = async (field) => {
    setError('');
    setLoading(true);

    const payload = {};
    
    if (field === 'name') {
      payload.name = formData.name;
    } else if (field === 'email') {
      payload.email = formData.email;
    } else if (field === 'password') {
      if (!formData.password || !formData.password_confirmation) {
        setError('Completa todos los campos de contraseña');
        setLoading(false);
        return;
      }
      if (formData.password !== formData.password_confirmation) {
        setError('Las contraseñas no coinciden');
        setLoading(false);
        return;
      }
      payload.password = formData.password;
      payload.password_confirmation = formData.password_confirmation;
    }

    try {
      const result = await api.partialUpdateUser(user.id, payload);

      if (result.ok) {
        alert('Campo actualizado correctamente');
        
        // Actualizar localStorage solo para nombre y email
        if (field !== 'password') {
          const updatedUser = { ...user, ...payload };
          localStorage.setItem('user', JSON.stringify(updatedUser));
        }
        
        setEditingField(null);
        
        // Limpiar campos de contraseña
        if (field === 'password') {
          setFormData({
            ...formData,
            password: '',
            password_confirmation: '',
          });
        }
        
        // Recargar página solo si se cambió nombre (para actualizar navbar)
        if (field === 'name') {
          window.location.reload();
        }
      } else {
        setError(result.message || 'Error al actualizar');
      }
    } catch (err) {
      setError('Error de conexión con el servidor');
    }

    setLoading(false);
  };

  const handleDeleteAccount = async () => {
    if (confirm('¿Estás COMPLETAMENTE seguro de que deseas eliminar tu cuenta? Esta acción NO se puede deshacer y perderás todos tus cócteles e ingredientes.')) {
      const result = await api.deleteAccount(user.id);
      
      if (result.ok) {
        alert('Tu cuenta ha sido eliminada');
        onLogout();
      } else {
        alert(result.message || 'Error al eliminar la cuenta');
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={onBack}
          className="mb-6 flex items-center text-green-700 hover:text-green-800 transition"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Volver
        </button>

        <h1 className="text-3xl font-bold text-gray-800 mb-6">Mi Perfil</h1>

        <div className="flex items-center justify-center mb-6">
          <div className="w-24 h-24 bg-green-700 rounded-full flex items-center justify-center">
            <User className="w-12 h-12 text-white" />
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* NOMBRE */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-4">
          <label className="block text-sm font-semibold text-gray-600 mb-2">Nombre</label>
          {editingField === 'name' ? (
            <div className="space-y-2">
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleUpdateField('name')}
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 disabled:opacity-50 transition"
                >
                  {loading ? 'Guardando...' : 'Guardar'}
                </button>
                <button
                  onClick={() => {
                    setEditingField(null);
                    setFormData({ ...formData, name: user?.name });
                    setError('');
                  }}
                  className="flex-1 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-between items-center">
              <p className="text-lg text-gray-800">{user?.name}</p>
              <button
                onClick={() => setEditingField('name')}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 flex items-center transition"
              >
                <Edit2 className="w-4 h-4 mr-1" /> Editar
              </button>
            </div>
          )}
        </div>

        {/* EMAIL */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-4">
          <label className="block text-sm font-semibold text-gray-600 mb-2">Email</label>
          {editingField === 'email' ? (
            <div className="space-y-2">
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
              <div className="flex gap-2">
                <button
                  onClick={() => handleUpdateField('email')}
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 disabled:opacity-50 transition"
                >
                  {loading ? 'Guardando...' : 'Guardar'}
                </button>
                <button
                  onClick={() => {
                    setEditingField(null);
                    setFormData({ ...formData, email: user?.email });
                    setError('');
                  }}
                  className="flex-1 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-between items-center">
              <p className="text-lg text-gray-800">{user?.email}</p>
              <button
                onClick={() => setEditingField('email')}
                className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 flex items-center transition"
              >
                <Edit2 className="w-4 h-4 mr-1" /> Editar
              </button>
            </div>
          )}
        </div>

        {/* CONTRASEÑA */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <label className="block text-sm font-semibold text-gray-600 mb-2">Contraseña</label>
          {editingField === 'password' ? (
            <div className="space-y-3">
              <input
                type="password"
                placeholder="Nueva contraseña"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
              <input
                type="password"
                placeholder="Confirmar nueva contraseña"
                value={formData.password_confirmation}
                onChange={(e) => setFormData({ ...formData, password_confirmation: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
                required
              />
              <p className="text-xs text-gray-500">
                La contraseña debe tener al menos 8 caracteres, incluir mayúsculas, minúsculas, números y símbolos.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleUpdateField('password')}
                  disabled={loading}
                  className="flex-1 px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 disabled:opacity-50 transition"
                >
                  {loading ? 'Guardando...' : 'Cambiar Contraseña'}
                </button>
                <button
                  onClick={() => {
                    setEditingField(null);
                    setFormData({
                      ...formData,
                      password: '',
                      password_confirmation: '',
                    });
                    setError('');
                  }}
                  className="flex-1 px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-between items-center">
              <input
                type="password"
                value="••••••••"
                disabled
                className="flex-1 px-4 py-2 border rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
              />
              <button
                onClick={() => setEditingField('password')}
                className="ml-2 px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 flex items-center transition"
              >
                <Edit2 className="w-4 h-4 mr-1" /> Cambiar
              </button>
            </div>
          )}
        </div>

        {/* ZONA DE PELIGRO */}
        <div className="bg-red-50 border-2 border-red-200 rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-red-700 mb-4">Cuidado</h2>
          <p className="text-gray-600 mb-4">
            Una vez que elimines tu cuenta, no hay vuelta atrás. Perderás todos tus cócteles, ingredientes y datos permanentemente.
          </p>
          <button
            onClick={handleDeleteAccount}
            className="w-full px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center justify-center transition"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Eliminar Cuenta 
          </button>
        </div>
      </div>
    </div>
  );
}