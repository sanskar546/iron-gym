import {useState} from 'react';
import {Dumbbell} from 'lucide-react';

interface MediaFrameProps {
  src?: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
}

export function MediaFrame({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-video',
  fallbackTitle,
  fallbackSubtitle,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden bg-gradient-to-br from-[#16181D] via-[#121418] to-[#0D0E11] flex flex-col justify-between p-6 border border-white/10 ${aspectClass} ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, rgba(225, 77, 42, 0.28), transparent 55%)',
          }}
        />
        <div className="relative flex items-center justify-between text-white/40">
          <Dumbbell className="w-5 h-5" aria-hidden="true" />
          <span className="font-mono text-xs tracking-wider">FOUNDRY FLOOR</span>
        </div>
        <div className="relative">
          <p className="font-display text-2xl font-bold tracking-tight text-[#F4F4F0]">
            {fallbackTitle}
          </p>
          {fallbackSubtitle && (
            <p className="mt-1 text-xs text-white/60">{fallbackSubtitle}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#131518] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-center transition-transform duration-300 ease-out"
      />
    </div>
  );
}
