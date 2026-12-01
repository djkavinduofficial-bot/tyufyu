import { useState } from 'react';
import { Play } from 'lucide-react';
import type { Platform } from '../types/growth';

interface VideoThumbnailProps {
  src?: string;
  title: string;
  platform: Platform;
  className?: string;
}

export function VideoThumbnail({
  src,
  title,
  platform,
  className = 'w-24 h-14',
}: VideoThumbnailProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <div
        className={`relative overflow-hidden rounded-md bg-slate-100 border border-slate-200 shrink-0 ${className}`}
      >
        <img
          src={src}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const isYouTube = platform === 'youtube';
  return (
    <div
      className={`relative overflow-hidden rounded-md border shrink-0 flex items-center justify-center ${
        isYouTube
          ? 'bg-red-50 border-red-200 text-red-700'
          : 'bg-blue-50 border-blue-200 text-blue-700'
      } ${className}`}
      aria-label={title}
    >
      <Play className="w-5 h-5" aria-hidden="true" />
    </div>
  );
}
