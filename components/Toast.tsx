import React, { useEffect, useState } from 'react';
import { ToastProps } from '../types';

const Toast: React.FC<ToastProps> = ({ id, message, type, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
      // Wait for fade-out transition before dismissing
      setTimeout(() => onDismiss(id), 300); 
    }, 5000); // Display for 5 seconds

    return () => clearTimeout(timer);
  }, [id, onDismiss]);

  const bgColor =
    type === 'success'
      ? 'bg-emerald-500'
      : type === 'error'
      ? 'bg-red-500'
      : 'bg-indigo-500';

  const icon =
    type === 'success'
      ? 'fas fa-check-circle'
      : type === 'error'
      ? 'fas fa-times-circle'
      : 'fas fa-info-circle';

  return (
    <div
      className={`
        flex items-center gap-3 p-4 mb-2 rounded-lg text-white text-sm shadow-lg
        transition-all duration-300 ease-out
        ${bgColor}
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
      `}
      role="alert"
    >
      <i className={`${icon} text-lg`}></i>
      <span>{message}</span>
      <button
        onClick={() => {
          setIsVisible(false);
          setTimeout(() => onDismiss(id), 300); // Allow fade-out
        }}
        className="ml-auto text-white hover:text-gray-100 focus:outline-none"
        aria-label="Dismiss"
      >
        <i className="fas fa-times text-xs"></i>
      </button>
    </div>
  );
};

export default Toast;
