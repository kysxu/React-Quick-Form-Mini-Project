import React from 'react';

const TextField = ({ label, name, value, onChange, error, type = 'text', placeholder, isTextArea = false }) => {
  const InputComponent = isTextArea ? 'textarea' : 'input';
  
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label htmlFor={name} className="text-sm font-medium text-slate-700">
        {label}
      </label>
      <InputComponent
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={isTextArea ? 4 : undefined}
        className={`w-full px-4 py-2.5 rounded-lg border bg-white text-slate-900 focus:outline-none focus:ring-2 transition-shadow duration-200 ${
          error 
            ? 'border-red-500 focus:ring-red-500/20' 
            : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20 hover:border-slate-400'
        }`}
      />
      {error && (
        <span className="text-sm text-red-500 font-medium animate-in fade-in slide-in-from-top-1">
          {error}
        </span>
      )}
    </div>
  );
};

export default TextField;
