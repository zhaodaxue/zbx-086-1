import React from 'react';
import { X, Calendar, Hammer } from 'lucide-react';
import { useExhibitStore } from '@/store/useExhibitStore';

export const ExhibitCard: React.FC = () => {
  const { getSelectedExhibit, clearSelection } = useExhibitStore();
  const exhibit = getSelectedExhibit();

  const isVisible = !!exhibit;

  return (
    <div
      className={`absolute left-8 top-1/2 -translate-y-1/2 w-80
        transition-all duration-500 ease-out z-20
        ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8 pointer-events-none'}`}
    >
      {exhibit && (
        <div
          className="relative rounded-2xl p-6 shadow-2xl overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #faf6ed 0%, #f0e6d2 100%)',
            boxShadow: `
              0 25px 50px -12px rgba(61, 43, 31, 0.4),
              0 0 0 1px rgba(139, 105, 20, 0.2),
              inset 0 1px 0 rgba(255, 255, 255, 0.8)
            `,
          }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-1.5"
            style={{
              background: `linear-gradient(90deg, ${exhibit.color} 0%, ${exhibit.color}99 100%)`,
            }}
          />

          <button
            onClick={clearSelection}
            className="absolute top-4 right-4 w-8 h-8 rounded-full
              bg-amber-900/10 hover:bg-amber-900/20
              flex items-center justify-center
              text-amber-900/60 hover:text-amber-900
              transition-colors duration-200"
          >
            <X size={18} />
          </button>

          <div className="mb-4">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center text-4xl
                mb-4 shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${exhibit.color}dd 0%, ${exhibit.color}99 100%)`,
                boxShadow: `0 8px 20px ${exhibit.color}44`,
              }}
            >
              {exhibit.icon}
            </div>

            <h2
              className="text-2xl font-bold text-amber-950 mb-1"
              style={{ fontFamily: 'serif' }}
            >
              {exhibit.name}
            </h2>
            <p className="text-amber-700/70 text-sm">展品编号：{exhibit.id.toUpperCase()}</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${exhibit.color}22` }}
              >
                <Calendar size={18} style={{ color: exhibit.color }} />
              </div>
              <div>
                <p className="text-xs text-amber-800/50 uppercase tracking-wider mb-0.5">
                  年代
                </p>
                <p className="text-amber-950 font-medium">{exhibit.era}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: `${exhibit.color}22` }}
              >
                <Hammer size={18} style={{ color: exhibit.color }} />
              </div>
              <div>
                <p className="text-xs text-amber-800/50 uppercase tracking-wider mb-0.5">
                  用途
                </p>
                <p className="text-amber-950 font-medium">{exhibit.usage}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-amber-900/10">
              <p className="text-sm text-amber-900/70 leading-relaxed">
                {exhibit.description}
              </p>
            </div>
          </div>

          <div
            className="absolute -bottom-4 right-6 text-6xl opacity-10 pointer-events-none"
            style={{ color: exhibit.color }}
          >
            {exhibit.icon}
          </div>
        </div>
      )}
    </div>
  );
};
