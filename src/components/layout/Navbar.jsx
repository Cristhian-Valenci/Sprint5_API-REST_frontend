// src/components/layout/Navbar.jsx
import React, { useState } from 'react';
import { User, Wine, Utensils, LogOut, ChevronDown } from 'lucide-react';

export function Navbar({ user, onLogout, currentView, onViewChange }) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <nav className="bg-green-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <div className="flex items-center">
            <Wine className="w-8 h-8 mr-2" />
            <span className="text-xl font-bold">Cocteleando</span>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={() => onViewChange('cocktails')}
              className={`px-4 py-2 rounded flex items-center ${currentView === 'cocktails' ? 'bg-green-800' : 'hover:bg-green-600'}`}
            >
              <Wine className="w-4 h-4 mr-2" />
              Cócteles
            </button>
            <button
              onClick={() => onViewChange('ingredients')}
              className={`px-4 py-2 rounded flex items-center ${currentView === 'ingredients' ? 'bg-green-800' : 'hover:bg-green-600'}`}
            >
              <Utensils className="w-4 h-4 mr-2" />
              Ingredientes
            </button>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center space-x-2 px-4 py-2 rounded hover:bg-green-600 transition"
          >
            <User className="w-5 h-5" />
            <span>{user?.name}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
          </button>

          {showUserMenu && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowUserMenu(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-20 overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-200">
                  <p className="text-sm text-gray-500">Sesión iniciada como</p>
                  <p className="text-sm font-semibold text-gray-800 truncate">{user?.email}</p>
                </div>
                
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onViewChange('profile');
                  }}
                  className="w-full px-4 py-3 text-left text-gray-700 hover:bg-gray-100 flex items-center transition"
                >
                  <User className="w-4 h-4 mr-3" />
                  Ver perfil
                </button>
                
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    onLogout();
                  }}
                  className="w-full px-4 py-3 text-left text-red-600 hover:bg-red-50 flex items-center border-t border-gray-200 transition"
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Cerrar sesión
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}