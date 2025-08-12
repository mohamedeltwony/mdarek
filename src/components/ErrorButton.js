'use client';

export default function ErrorButton({ onRetry, children, className }) {
  return (
    <button 
      onClick={onRetry} 
      className={className}
    >
      {children}
    </button>
  );
}