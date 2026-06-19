import React from 'react';
import { useExhibitStore } from '@/store/useExhibitStore';
import { useRotation } from '@/hooks/useRotation';
import { ExhibitItem } from './ExhibitItem';

const STAGE_RADIUS = 280;

export const ExhibitStage: React.FC = () => {
  const { rotation, clearSelection, exhibits } = useExhibitStore();
  const { containerRef, handlePointerDown, handlePointerMove, handlePointerUp } =
    useRotation({
      sensitivity: 0.4,
      inertiaDecay: 0.94,
      animationDuration: 700,
    });

  const handleStageClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      clearSelection();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center
        cursor-grab active:cursor-grabbing select-none"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onClick={handleStageClick}
      style={{ perspective: '1200px' }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center top, rgba(201, 169, 97, 0.15) 0%, transparent 60%)',
        }}
      />

      <div
        className="relative"
        style={{
          width: '500px',
          height: '500px',
          transformStyle: 'preserve-3d',
          transform: `rotateX(-15deg) rotateY(${rotation}deg)`,
          willChange: 'transform',
        }}
      >
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            rounded-full shadow-2xl"
          style={{
            width: '400px',
            height: '400px',
            background: `
              radial-gradient(circle at 30% 30%, #a0522d 0%, #8b4513 40%, #5d2e0c 100%)
            `,
            transform: 'rotateX(90deg) translateZ(-30px)',
            boxShadow: '0 0 60px rgba(0,0,0,0.5)',
          }}
        >
          <div
            className="absolute inset-4 rounded-full border-2 border-amber-900/40"
            style={{
              background:
                'repeating-radial-gradient(circle at center, transparent 0px, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 11px)',
            }}
          />
        </div>

        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            rounded-full"
          style={{
            width: '420px',
            height: '60px',
            background: 'linear-gradient(180deg, #8b4513 0%, #5d2e0c 50%, #3d1e08 100%)',
            transform: 'rotateX(90deg) translateZ(0px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
          }}
        />

        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
            rounded-full"
          style={{
            width: '380px',
            height: '380px',
            background:
              'radial-gradient(circle at center, rgba(0,0,0,0.4) 0%, transparent 70%)',
            transform: 'rotateX(90deg) translateZ(1px)',
            filter: 'blur(10px)',
          }}
        />

        {exhibits.map((exhibit) => (
          <ExhibitItem key={exhibit.id} exhibit={exhibit} radius={STAGE_RADIUS} />
        ))}
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2
          text-amber-900/40 text-sm pointer-events-none
          flex items-center gap-2"
      >
        <span className="inline-block w-6 h-0.5 bg-amber-900/30 rounded" />
        <span>拖拽旋转 · 点击查看</span>
        <span className="inline-block w-6 h-0.5 bg-amber-900/30 rounded" />
      </div>
    </div>
  );
};
