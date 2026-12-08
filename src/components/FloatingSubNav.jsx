import React from 'react';

export default function FloatingSubNav({ items = [], activeId, onSelect }) {
  const handleClick = (id) => {
    if (onSelect) onSelect(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 max-w-[94vw]">
      <div className="bg-white/85 backdrop-blur-xl border border-black/10 shadow-[0_10px_30px_rgba(0,0,0,0.12)] rounded-full p-1.5 flex items-center gap-1 overflow-x-auto">
        {items.map((item) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleClick(item.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
                active
                  ? 'bg-[#1A1A1A] text-white'
                  : 'text-[#1A1A1A] hover:bg-[#F0F2F1]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
