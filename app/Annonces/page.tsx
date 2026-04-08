"use client"
import React from 'react';
import { Search, SlidersHorizontal, MapPin, Star } from 'lucide-react';
// import LikeButton from '../Components/LikeButton';

export default function AnnoncesPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header / Barre de recherche et Filtres */}
      <div className="bg-white border-b sticky top-0 z-10 py-6 px-4 md:px-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <h1 className="text-2xl font-bold text-slate-800">Toutes les Annonces</h1>
          
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Barre de recherche principale */}
            <div className="relative grow">
              <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                <Search size={18} />
              </span>
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="input input-bordered w-full pl-10 bg-slate-50 focus:bg-white transition-all"
              />
            </div>

            {/* Filtres Dropdowns */}
            <div className="flex flex-wrap gap-2">
              <select className="select select-bordered bg-slate-50 font-medium">
                <option disabled selected>Toutes catégories</option>
                <option>Immobilier</option>
                <option>Traiteur</option>
                <option>Décoration</option>
              </select>

              <select className="select select-bordered bg-slate-50 font-medium">
                <option selected>Plus récent</option>
                <option>Prix croissant</option>
                <option>Prix décroissant</option>
              </select>

              <button className="btn btn-outline border-slate-300 gap-2 font-bold capitalize">
                <SlidersHorizontal size={18} />
                Filtres
              </button>
            </div>
          </div>
          
          <p className="text-sm text-slate-500 font-medium">6 annonces trouvées</p>
        </div>
      </div>

      {/* Grille des Annonces */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Tu peux mapper ici tes données. Exemple pour une carte : */}
          {[1, 2, 3, 4, 5, 6].map((ad) => (
            <div key={ad} className="card bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all rounded-2xl overflow-hidden group">
              <figure className="relative h-52 bg-slate-100">
                {/* Badge et Like */}
                <div className="absolute top-3 left-3 badge badge-success text-white border-none py-3 px-3 text-xs font-bold">Disponible</div>
                {/* <LikeButton /> */}
                
                {/* Image Placeholder (comme sur ton screen 3) */}
                <div className="flex items-center justify-center w-full h-full text-slate-300">
                   <svg className="w-16 h-16 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                </div>
              </figure>

              <div className="p-5 space-y-3">
                <h3 className="font-bold text-lg text-slate-800 truncate">Équipement de Décoration Événementiel</h3>
                
                <div className="flex items-center text-slate-400 text-sm gap-1">
                  <MapPin size={14} />
                  <span>Lyon</span>
                </div>

                <div className="flex items-center gap-1 text-sm">
                  <Star size={16} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-bold text-slate-700">4.7</span>
                  <span className="text-slate-400">(52 avis)</span>
                </div>
                <div className="flex justify-between items-center mt-4 border-t pt-4">
                  <p className="text-blue-600 font-bold text-xl">
                    150€<span className="text-slate-400 text-sm font-normal">/jour</span>
                  </p>
                  <button className="btn btn-neutral btn-sm rounded-lg px-4">Voir détails</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}