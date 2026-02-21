// src/components/forms/FormFields.jsx
import React from 'react';

const labelClass = "block text-sm font-medium text-navy mb-1";
const baseInputClass = "w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all bg-gray-50 text-navy";

export const Input = ({ label, id, error, ...props }) => (
  <div className="mb-4">
    {label && <label htmlFor={id} className={labelClass}>{label}</label>}
    <input id={id} className={`${baseInputClass} ${error ? 'border-red-500' : ''}`} {...props} />
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

export const Select = ({ label, id, options, error, ...props }) => (
  <div className="mb-4">
    {label && <label htmlFor={id} className={labelClass}>{label}</label>}
    <select id={id} className={`${baseInputClass} ${error ? 'border-red-500' : ''}`} {...props}>
      <option value="" disabled>Select an option</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

export const Textarea = ({ label, id, error, rows = 4, ...props }) => (
  <div className="mb-4">
    {label && <label htmlFor={id} className={labelClass}>{label}</label>}
    <textarea id={id} rows={rows} className={`${baseInputClass} resize-none ${error ? 'border-red-500' : ''}`} {...props} />
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);