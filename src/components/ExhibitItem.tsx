import React, { useMemo } from 'react';
import type { Exhibit } from '@/data/exhibits';
import { useExhibitStore } from '@/store/useExhibitStore';

interface ExhibitItemProps {
  exhibit: Exhibit;
  radius: number;
}

export const ExhibitItem: React.FC<ExhibitItemProps> = ({ exhibit, radius }) => {
  const { selectedId, selectExhibit, rotation } = useExhibitStore();

  const isSelected = selectedId === exhibit.id;

  const transform = useMemo(() => {
    const angle = exhibit.angle;
    return `rotateY(${angle}deg) translateZ(${radius}px) rotateY(${-angle}deg)`;
  }, [exhibit.angle, radius]);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectExhibit(exhibit.id);
  };

  const exhibitFrontAngle = ((360 - exhibit.angle) % 360 + 360) % 360;
  const normalizedRotation = ((rotation % 360) + 360) % 360;
  let rawDiff = exhibitFrontAngle - normalizedRotation;
  while (rawDiff > 180) rawDiff -= 360;
  while (rawDiff < -180) rawDiff += 360;
  const distanceFromFront = Math.abs(rawDiff);
  const isFront = distanceFromFront < 30;
  const distanceFromCenter = distanceFromFront;
  const scale = 1 - (distanceFromCenter / 180) * 0.3;
  const opacity = isFront ? 1 : 0.6 - (distanceFromCenter / 180) * 0.3;

  return (
    <div
      className="absolute inset-0 flex items-center justify-center cursor-pointer"
      style={{
        transform,
        transformStyle: 'preserve-3d',
        pointerEvents: isFront ? 'auto' : 'none',
      }}
      onClick={handleClick}
    >
      <div
        className={`relative transition-all duration-300 ease-out ${
          isSelected ? 'z-10' : ''
        }`}
        style={{
          transform: `scale(${isSelected ? scale * 1.2 : scale})`,
          opacity,
        }}
      >
        <div
          className={`relative flex items-center justify-center w-24 h-28 rounded-lg
            transition-all duration-300 ease-out
            ${isSelected
              ? 'ring-4 ring-amber-500/60 shadow-2xl'
              : 'hover:scale-105 shadow-lg'
            }`}
          style={{
            background: `linear-gradient(135deg, ${exhibit.color}dd 0%, ${exhibit.color}99 100%)`,
            boxShadow: isSelected
              ? `0 0 40px ${exhibit.color}66, 0 10px 30px rgba(0,0,0,0.3)`
              : '0 8px 25px rgba(0,0,0,0.2)',
          }}
        >
          <span className="text-5xl drop-shadow-lg">{exhibit.icon}</span>

          <div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1
              bg-amber-900/90 text-amber-100 text-xs font-medium rounded-full
              whitespace-nowrap backdrop-blur-sm"
          >
            {exhibit.name}
          </div>

          {isSelected && (
            <div className="absolute -top-2 -right-2 w-8 h-8 bg-amber-500 rounded-full
              flex items-center justify-center text-white text-sm font-bold
              animate-pulse shadow-lg">
              ✓
            </div>
          )}
        </div>

        <div
          className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full
            bg-black/30 blur-md"
          style={{
            transform: `translateX(-50%) scaleX(${scale * 0.8})`,
          }}
        />
      </div>
    </div>
  );
};
