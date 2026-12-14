import React, { useState, useEffect } from 'react';

const OptimizedImage = ({ 
  src, 
  alt, 
  className = '', 
  width, 
  height, 
  placeholder = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0iI2YwZjBmMCIvPjwvc3ZnPg==',
  sizes = '100vw',
  priority = false
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [imageSrc, setImageSrc] = useState(placeholder);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    const imgElement = document.createElement('img');
    observer.observe(imgElement);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isInView || priority) {
      const img = new Image();
      img.onload = () => {
        setImageSrc(src);
        setIsLoaded(true);
      };
      img.src = src;
    }
  }, [src, isInView, priority]);

  const generateSrcSet = (src) => {
    if (!src || src.startsWith('data:')) return src;
    
    // For external images, return as is
    if (src.startsWith('http')) return src;
    
    // For local images, generate responsive srcset
    const baseName = src.replace(/\.[^/.]+$/, '');
    const extension = src.split('.').pop();
    
    return `${baseName}-300.${extension} 300w, ${baseName}-600.${extension} 600w, ${baseName}-900.${extension} 900w, ${src} 1200w`;
  };

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={`${className} ${isLoaded ? 'loaded' : 'loading'}`}
      width={width}
      height={height}
      sizes={sizes}
      srcSet={generateSrcSet(src)}
      loading={priority ? 'eager' : 'lazy'}
      style={{
        opacity: isLoaded ? 1 : 0.3,
        transition: 'opacity 0.3s ease-in-out',
        filter: isLoaded ? 'none' : 'blur(2px)',
      }}
    />
  );
};

export default OptimizedImage; 
