import { Star } from 'lucide-react';

interface RatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
  showValue?: boolean;
}

export default function Rating({ rating, maxRating = 5, size = 16, showValue = false }: RatingProps) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {Array.from({ length: maxRating }, (_, i) => {
          const fillPercentage = Math.min(Math.max(rating - i, 0), 1) * 100;
          
          return (
            <div key={i} className="relative" style={{ width: size, height: size }}>
              <Star
                size={size}
                className="absolute text-gray-300"
                fill="currentColor"
              />
              <div
                className="absolute overflow-hidden"
                style={{ width: `${fillPercentage}%` }}
              >
                <Star
                  size={size}
                  className="text-(--color-accent)"
                  fill="currentColor"
                />
              </div>
            </div>
          );
        })}
      </div>
      {showValue && (
        <span className="body-sm text-(--color-text-muted) ml-1">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}