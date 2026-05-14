'use client';
import React, { forwardRef, useState, useEffect, useRef } from 'react';

const Component = forwardRef((props, ref) => {
  const [scrollPositions, setScrollPositions] = useState({ left: 0, right: 0 });
  const [hoveredColumn, setHoveredColumn] = useState(null);
  const leftColRef = React.useRef(null);
  const rightColRef = React.useRef(null);

  const handleScroll = (side) => (e) => {
    const scrollTop = e.target.scrollTop;
    setScrollPositions(prev => ({
      ...prev,
      [side]: scrollTop
    }));
  };

  useEffect(() => {
    const handleWheel = (e) => {
      if (!hoveredColumn) return;
      
      const col = hoveredColumn === 'left' ? leftColRef.current : rightColRef.current;
      if (col) {
        const scrollAmount = e.deltaY;
        col.scrollTop += scrollAmount;
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [hoveredColumn]);

  const images = [
    'https://images.unsplash.com/photo-1718838541476-d04e71caa347?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1715432362539-6ab2ab480db2?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1718601980986-0ce75101d52d?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1685904042960-66242a0ac352?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1719411182379-ffd97c1f7ebf?w=500&auto=format&fit=crop'
  ];

  const imagesRight = [
    'https://images.unsplash.com/photo-1719547907790-f661a88302c2?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1599054799131-4b09c73a63cf?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1719963532023-01b573d1d584?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1714328101501-3594de6cb80f?w=500&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1719554873571-0fd6bf322bb1?w=500&auto=format&fit=crop'
  ];

  return (
    <main className='bg-[#0a0a0b] w-full h-screen flex gap-2 p-2 overflow-hidden' ref={ref}>
      {/* Left column */}
      <div
        ref={leftColRef}
        className='flex-1 overflow-y-scroll'
        onScroll={handleScroll('left')}
        onMouseEnter={() => setHoveredColumn('left')}
        onMouseLeave={() => setHoveredColumn(null)}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <style>{`
          div::-webkit-scrollbar { display: none; }
        `}</style>
        <div className='space-y-2'>
          {images.map((src, i) => (
            <figure key={i} className='w-full flex-shrink-0'>
              <img
                src={src}
                alt={`Gallery image ${i + 1}`}
                className='w-full h-96 object-cover rounded-md'
              />
            </figure>
          ))}
        </div>
      </div>

      {/* Right column */}
      <div
        ref={rightColRef}
        className='flex-1 overflow-y-scroll'
        onScroll={handleScroll('right')}
        onMouseEnter={() => setHoveredColumn('right')}
        onMouseLeave={() => setHoveredColumn(null)}
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        <div className='space-y-2'>
          {imagesRight.map((src, i) => (
            <figure key={i} className='w-full flex-shrink-0'>
              <img
                src={src}
                alt={`Gallery image ${i + 6}`}
                className='w-full h-96 object-cover rounded-md'
              />
            </figure>
          ))}
        </div>
      </div>
    </main>
  );
});

Component.displayName = 'StickyScrollGallery';

export default Component;