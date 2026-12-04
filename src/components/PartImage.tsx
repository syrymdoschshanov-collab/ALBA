import { useState } from 'react';
import { Cog } from 'lucide-react';

interface PartImageProps {
  src: string;
  alt: string;
  oemCode: string;
  brand: string;
  className?: string;
}

export function PartImage({ src, alt, oemCode, brand, className = '' }: PartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-zinc-100 text-zinc-500 p-4 text-center select-none ${className}`}
      >
        <Cog className="w-10 h-10 text-zinc-400 mb-2 stroke-[1.5]" />
        <span className="font-mono text-xs font-medium text-zinc-700">{oemCode}</span>
        <span className="text-xs text-zinc-500 mt-0.5">{brand}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
