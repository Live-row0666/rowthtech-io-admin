import React, { useState } from 'react';

const ImageOptimizer = ({ 
  src, 
  alt, 
  className = '', 
  width, 
  height,
  priority = false 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setIsLoaded(true);
  };

  const handleError = () => {
    setHasError(true);
  };

  // Generate responsive srcset for better performance
  const generateSrcSet = (src) => {
    if (!src || src.startsWith('data:')) return src;
    
    // For external images, return as is
    if (src.startsWith('http')) return src;
    
    // For local images, generate responsive srcset
    const baseName = src.replace(/\.[^/.]+$/, '');
    const extension = src.split('.').pop();
    
    return `${baseName}-300.${extension} 300w, ${baseName}-600.${extension} 600w, ${src} 900w`;
  };

  if (hasError) {
    return (
      <div 
        className={`${className} image-error`}
        style={{
          width: width || '100%',
          height: height || '200px',
          backgroundColor: '#f0f0f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '4px'
        }}
      >
        <span style={{ color: '#999', fontSize: '12px' }}>Image not available</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`${className} ${isLoaded ? 'loaded' : 'loading'}`}
      width={width}
      height={height}
      srcSet={generateSrcSet(src)}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      loading={priority ? 'eager' : 'lazy'}
      onLoad={handleLoad}
      onError={handleError}
      style={{
        opacity: isLoaded ? 1 : 0.3,
        transition: 'opacity 0.3s ease-in-out',
        filter: isLoaded ? 'none' : 'blur(1px)',
        maxWidth: '100%',
        height: 'auto'
      }}
    />
  );
};

export default ImageOptimizer; 
