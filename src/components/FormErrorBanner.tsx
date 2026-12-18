import React from 'react';

interface FormErrorBannerProps {
  message: string;
}

export default function FormErrorBanner({ message }: FormErrorBannerProps) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium"
    >
      ⚠️ {message}
    </div>
  );
}
