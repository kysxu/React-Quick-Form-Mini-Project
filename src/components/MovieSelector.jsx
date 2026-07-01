import React from 'react';

const MovieSelector = ({ movies, selectedMovie, onChange, error }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <label className="text-sm font-medium text-slate-700">ภาพยนตร์ที่ชื่นชอบ</label>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {movies.map((movie) => {
          const isSelected = selectedMovie === movie.title;
          
          return (
            <label 
              key={movie.title}
              className={`relative flex flex-col p-4 rounded-xl cursor-pointer border-2 transition-all duration-200 ${
                isSelected 
                  ? 'border-indigo-600 bg-indigo-50 shadow-sm shadow-indigo-100' 
                  : 'border-slate-200 hover:border-indigo-300 bg-white hover:bg-slate-50'
              }`}
            >
              <input 
                type="radio" 
                name="movie" 
                value={movie.title}
                checked={isSelected}
                onChange={onChange}
                className="sr-only"
              />
              <div className="flex justify-between items-start mb-1">
                <span className={`font-semibold text-base ${isSelected ? 'text-indigo-900' : 'text-slate-900'}`}>
                  {movie.title}
                </span>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              <span className={`text-sm ${isSelected ? 'text-indigo-700' : 'text-slate-500'}`}>
                {movie.year} • {movie.director}
              </span>
            </label>
          );
        })}
      </div>
      
      {error && (
        <span className="text-sm text-red-500 font-medium animate-in fade-in slide-in-from-top-1 mt-1">
          {error}
        </span>
      )}
    </div>
  );
};

export default MovieSelector;
