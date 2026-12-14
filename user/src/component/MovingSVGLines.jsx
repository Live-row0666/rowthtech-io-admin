import React, { useEffect, useRef } from "react";
import { ReactComponent as LinesSVG } from "../Assets/image 280.svg";

const MovingSVGLines = () => {
  const svgRef = useRef(null);

  useEffect(() => {
    const container = svgRef.current;
    if (!container) return;

    // Add global CSS for animations
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes moveRight {
        0%, 100% { transform: translateX(0px); }
        50% { transform: translateX(15px); }
      }
      @keyframes moveLeft {
        0%, 100% { transform: translateX(0px); }
        50% { transform: translateX(-15px); }
      }
      @keyframes moveUp {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-15px); }
      }
      @keyframes moveDown {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(15px); }
      }
    `;
    document.head.appendChild(style);

    // Wait for SVG to load and then animate
    const timer = setTimeout(() => {
      const svg = container.querySelector('svg');
      if (svg) {
        const lines = svg.querySelectorAll('line');
        const paths = svg.querySelectorAll('path');
        const rects = svg.querySelectorAll('rect');
        const circles = svg.querySelectorAll('circle');
        
        // Animate lines
        lines.forEach((line, index) => {
          const animations = ['moveRight 3s ease-in-out infinite', 'moveLeft 3s ease-in-out infinite', 'moveUp 3s ease-in-out infinite', 'moveDown 3s ease-in-out infinite'];
          line.style.animation = animations[index % 4];
          line.style.animationDelay = `${index * 0.3}s`;
        });
        
        // Animate paths
        paths.forEach((path, index) => {
          const animations = ['moveLeft 3s ease-in-out infinite', 'moveRight 3s ease-in-out infinite', 'moveDown 3s ease-in-out infinite', 'moveUp 3s ease-in-out infinite'];
          path.style.animation = animations[index % 4];
          path.style.animationDelay = `${index * 0.4}s`;
        });
        
        // Animate other elements
        rects.forEach((rect, index) => {
          rect.style.animation = 'moveUp 3s ease-in-out infinite';
          rect.style.animationDelay = `${index * 0.2}s`;
        });
        
        circles.forEach((circle, index) => {
          circle.style.animation = 'moveDown 3s ease-in-out infinite';
          circle.style.animationDelay = `${index * 0.5}s`;
        });
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, []);

  return (
    <div 
      ref={svgRef}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "400px"
      }}
    >
      <div style={{ width: "100%", maxWidth: "600px" }}>
        <LinesSVG style={{ width: "100%", height: "auto" }} />
      </div>
    </div>
  );
};

export default MovingSVGLines;
