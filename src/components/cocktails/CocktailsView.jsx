// src/components/cocktails/CocktailsView.jsx
import React, { useState, useEffect } from 'react';
import { Search, Plus, Edit2, Trash2, Star, Wine, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { api } from '../../services/api';
import { CocktailModal } from './CocktailModal';

export function CocktailsView() {
  const [cocktails, setCocktails] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterFavorites, setFilterFavorites] = useState(false);
  const [selectedCocktail, setSelectedCocktail] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [viewDetails, setViewDetails] = useState(null);
  const [pagination, setPagination] = useState({
    current_page: 1,
    last_page: 1,
    total: 0
  });
  const [favoriteCocktails, setFavoriteCocktails] = useState(new Set());

  useEffect(() => {
    loadData();
  }, [sortBy, filterFavorites, pagination.current_page]);

  const loadData = async () => {
    setLoading(true);
    
    const params = { 
      order: sortBy,
      page: pagination.current_page
    };
    
    if (filterFavorites) {
      params.favorite = 'true';
    }
    
    const [cocktailsRes, ingredientsRes] = await Promise.all([
      search ? api.searchCocktails({ ...params, name: search }) : api.searchCocktails(params),
      api.getIngredients(),
    ]);

    if (cocktailsRes.ok) {
      const data = cocktailsRes.data;
      setCocktails(data.data || []);
      setPagination({
        current_page: data.current_page || 1,
        last_page: data.last_page || 1,
        total: data.total || 0
      });
    }
    
    if (ingredientsRes.ok) {
      setIngredients(ingredientsRes.data);
    }
    
    setLoading(false);
  };

  const handleSearch = () => {
    setPagination({ ...pagination, current_page: 1 });
    loadData();
  };

  const handleSave = async (formData) => {
    const result = selectedCocktail
      ? await api.updateCocktail(selectedCocktail.id, formData)
      : await api.createCocktail(formData);

    if (result.ok) {
      setShowModal(false);
      setSelectedCocktail(null);
      loadData();
      return true;
    } else {
      console.error('Error del servidor:', result.message, result.data);
      alert(result.message || 'Error al guardar el cóctel. Verifica los datos.');
      return false;
    }
  };

  const handleDelete = async (id) => {
    if (confirm('¿Estás seguro de eliminar este cóctel?')) {
      const result = await api.deleteCocktail(id);
      if (result.ok) loadData();
    }
  };

  const handleToggleFavorite = async (cocktail) => {
    const isFavorite = favoriteCocktails.has(cocktail.id);
    
    const result = isFavorite 
      ? await api.removeFavorite(cocktail.id)
      : await api.addFavorite(cocktail.id);

    if (result.ok) {
      const newFavorites = new Set(favoriteCocktails);
      if (isFavorite) {
        newFavorites.delete(cocktail.id);
      } else {
        newFavorites.add(cocktail.id);
      }
      setFavoriteCocktails(newFavorites);
      
      if (filterFavorites) {
        loadData();
      }
    }
  };

  const handleEdit = async (cocktail) => {
    const result = await api.getCocktail(cocktail.id);
    if (result.ok) {
      setSelectedCocktail(result.data);
      setShowModal(true);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Cócteles</h1>
        <button
          onClick={() => {
            setSelectedCocktail(null);
            setShowModal(true);
          }}
          className="px-6 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 flex items-center"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nuevo Cóctel
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar cócteles por nombre..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600"
          >
            <option value="name">Ordenar por nombre</option>
            <option value="created_at">Ordenar por fecha</option>
            <option value="favorites_first">Favoritos primero</option>
          </select>

          <button
            onClick={() => setFilterFavorites(!filterFavorites)}
            className={`px-4 py-2 rounded-lg flex items-center justify-center ${
              filterFavorites ? 'bg-yellow-500 text-white' : 'bg-gray-200 text-gray-700'
            }`}
          >
            <Star className="w-5 h-5 mr-2" />
            Solo Favoritos
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="mt-4 text-gray-600">Cargando cócteles...</p>
        </div>
      ) : cocktails.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <Wine className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 text-lg">No se encontraron cócteles</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {cocktails.map((cocktail) => (
              <div key={cocktail.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-gray-800 flex-1">{cocktail.name}</h3>
                    <button
                      onClick={() => handleToggleFavorite(cocktail)}
                      className="text-yellow-500 hover:text-yellow-600 ml-2"
                    >
                      <Star className={`w-6 h-6 ${favoriteCocktails.has(cocktail.id) ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-2">{cocktail.description || 'Sin descripción'}</p>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setViewDetails(cocktail)}
                      className="flex-1 px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 flex items-center justify-center"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Ver
                    </button>
                               <button
                  onClick={() => handleEdit(cocktail)}
                  className="px-4 py-2 bg-white border-2 border-gray-300 text-black rounded-lg hover:bg-gray-50"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(cocktail.id)}
                  className="px-4 py-2 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {pagination.last_page > 1 && (
        <div className="flex justify-center items-center gap-4 mt-8">
          <button
            onClick={() => setPagination({ ...pagination, current_page: pagination.current_page - 1 })}
            disabled={pagination.current_page === 1}
            className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Anterior
          </button>
          
          <span className="text-gray-600">
            Página {pagination.current_page} de {pagination.last_page}
          </span>
          
          <button
            onClick={() => setPagination({ ...pagination, current_page: pagination.current_page + 1 })}
            disabled={pagination.current_page === pagination.last_page}
            className="px-4 py-2 bg-green-700 text-white rounded-lg hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
          >
            Siguiente
            <ChevronRight className="w-4 h-4 ml-2" />
          </button>
        </div>
      )}
    </>
  )}

  {showModal && (
    <CocktailModal
      cocktail={selectedCocktail}
      ingredients={ingredients}
      onClose={() => {
        setShowModal(false);
        setSelectedCocktail(null);
      }}
      onSave={handleSave}
    />
  )}

  {viewDetails && (
    <div className="fixed inset-0 bg-green-900 bg-opacity-40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-green-700">{viewDetails.name}</h2>
          <button onClick={() => setViewDetails(null)} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="space-y-4">
          <div>
            <h3 className="font-bold text-lg mb-2 text-green-700">Descripción</h3>
            <p className="text-gray-600">{viewDetails.description || 'Sin descripción'}</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2 text-green-700">Ingredientes</h3>
            <ul className="list-disc list-inside text-gray-600">
              {viewDetails.ingredients?.map((ing, i) => (
                <li key={i}>{ing.name} - {ing.amount} {ing.unit}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2 text-green-700">Método de Elaboración</h3>
            <p className="text-gray-600 whitespace-pre-line">{viewDetails.elaboration_method || 'Sin instrucciones'}</p>
          </div>
        </div>
      </div>
    </div>
  )}
</div>
);
}