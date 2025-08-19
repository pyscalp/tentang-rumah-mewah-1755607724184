import React from 'react';
import { useFormContext } from 'react-hook-form';

function Textarea({ name, label, placeholder, rows = 4, className = '', ...props }) {
  const { register, formState: { errors } } = useFormContext();
  const error = errors[name];

  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={name} className="block text-text text-lg font-medium mb-2">
          {label}
        </label>
      )}
      <textarea
        id={name}
        rows={rows}
        placeholder={placeholder}
        className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200 ${
          error ? 'border-red-500' : 'border-gray-300'
        } ${className}`}
        {...register(name)}
        {...props}
      ></textarea>
      {error && (
        <p className="text-red-500 text-sm mt-1">{error.message}</p>
      )}
    </div>
  );
}

export default Textarea;