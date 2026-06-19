import React from 'react';
import { useExhibitStore } from '@/store/useExhibitStore';
import { ChevronRight } from 'lucide-react';

export const ExhibitList: React.FC = () => {
  const { exhibits, selectedId, selectExhibit, getFrontExhibitId } = useExhibitStore();
  const frontId = getFrontExhibitId();

  return (
    <div className="w-72 flex-shrink-0 h-full flex flex-col">
      <div className="mb-4">
        <h3
          className="text-lg font-bold text-amber-950 mb-1"
          style={{ fontFamily: 'serif' }}
        >
          展品目录
        </h3>
        <p className="text-xs text-amber-800/50">共 {exhibits.length} 件展品</p>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-thin">
        {exhibits.map((exhibit, index) => {
          const isSelected = selectedId === exhibit.id;
          const isFront = frontId === exhibit.id && !selectedId;

          return (
            <button
              key={exhibit.id}
              onClick={() => selectExhibit(exhibit.id)}
              className={`w-full text-left p-3 rounded-xl transition-all duration-300
                flex items-center gap-3 group
                ${isSelected
                  ? 'bg-amber-900/10 ring-2 ring-amber-600/50 shadow-md'
                  : isFront
                  ? 'bg-amber-800/5'
                  : 'bg-white/40 hover:bg-amber-900/5 hover:shadow-sm'
                }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center text-2xl
                  transition-transform duration-300
                  ${isSelected ? 'scale-110' : 'group-hover:scale-105'}`}
                style={{
                  background: isSelected
                    ? `linear-gradient(135deg, ${exhibit.color}dd 0%, ${exhibit.color}99 100%)`
                    : `linear-gradient(135deg, ${exhibit.color}44 0%, ${exhibit.color}22 100%)`,
                  boxShadow: isSelected ? `0 4px 12px ${exhibit.color}44` : 'none',
                }}
              >
                {exhibit.icon}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs font-medium px-1.5 py-0.5 rounded
                      bg-amber-900/10 text-amber-800/70"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`font-medium truncate transition-colors
                      ${isSelected ? 'text-amber-950' : 'text-amber-900'}`}
                  >
                    {exhibit.name}
                  </span>
                </div>
                <p className="text-xs text-amber-800/50 mt-0.5 truncate">
                  {exhibit.era}
                </p>
              </div>

              <ChevronRight
                size={16}
                className={`flex-shrink-0 transition-all duration-300
                  ${isSelected
                    ? 'text-amber-600 translate-x-0'
                    : 'text-amber-900/30 -translate-x-1 group-hover:translate-x-0 group-hover:text-amber-700/50'
                  }`}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-amber-900/10">
        <div className="flex items-center justify-between text-xs text-amber-800/50">
          <span>当前视角</span>
          <span className="font-mono">
            {frontId
              ? exhibits.find((e) => e.id === frontId)?.name
              : '浏览中...'}
          </span>
        </div>
      </div>
    </div>
  );
};
