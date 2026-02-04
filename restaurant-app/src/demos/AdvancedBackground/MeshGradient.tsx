import React, { useEffect, useRef } from 'react';
import { createNoise3D } from 'simplex-noise';

interface MeshGradientProps {
  colors: string[];
  speed: number;
  density: number;
  quality: number; // 0-1 multiplier for resolution
}

export default function MeshGradient({ colors, speed, density, quality }: MeshGradientProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const noise3D = useRef(createNoise3D()).current;
  const timeRef = useRef(0);
  const frameIdRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let w = 0, h = 0;
    
    // Configuración de puntos del mesh
    // Creamos una rejilla de puntos que se mueven con ruido
    let points: { x: number; y: number; originX: number; originY: number; color: string; phase: number }[] = [];

    const init = () => {
      // Ajustar tamaño del canvas según calidad
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr * quality;
      canvas.height = rect.height * dpr * quality;
      w = canvas.width;
      h = canvas.height;
      // Escalar contexto para que coincida con coordenadas lógicas si fuera necesario, 
      // pero aquí dibujaremos directamente en píxeles del buffer para performance.

      points = [];
      // Crear puntos distribuidos
      const cols = Math.floor(density * 4); // Densidad controla columnas
      const rows = Math.floor(density * 3);
      
      const xStep = w / (cols - 1);
      const yStep = h / (rows - 1);

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          // Asignar color cíclicamente de la paleta
          const color = colors[(i + j) % colors.length];
          points.push({
            x: i * xStep,
            y: j * yStep,
            originX: i * xStep,
            originY: j * yStep,
            color,
            phase: Math.random() * 100
          });
        }
      }
    };

    const animate = () => {
      timeRef.current += speed * 0.002;
      
      // Limpiar (opcional si dibujamos todo, pero buena práctica)
      ctx.fillStyle = colors[0];
      ctx.fillRect(0, 0, w, h);

      // Actualizar posiciones
      points.forEach(p => {
        // Movimiento orgánico con ruido
        const noiseX = noise3D(p.originX * 0.001, p.originY * 0.001, timeRef.current);
        const noiseY = noise3D(p.originY * 0.001, p.originX * 0.001, timeRef.current + 100);
        
        // Amplitud de movimiento basada en el tamaño de la celda
        const amp = (w / density) * 0.8; 
        
        p.x = p.originX + noiseX * amp;
        p.y = p.originY + noiseY * amp;
      });

      // Dibujar gradientes radiales grandes para mezclar
      // Usamos globalCompositeOperation para mezclar colores suavemente
      // ctx.globalCompositeOperation = 'screen'; // O 'lighter', 'overlay'
      
      points.forEach(p => {
        const radius = (w / density) * 1.5;
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        
        // Convertir hex a rgba para transparencia
        // Asumimos colores hex simples por ahora, idealmente usar una utilidad de color
        gradient.addColorStop(0, p.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });

      frameIdRef.current = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      init();
    };

    window.addEventListener('resize', handleResize);
    init();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameIdRef.current);
    };
  }, [colors, speed, density, quality]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full filter blur-[60px] opacity-80 scale-110"
      style={{ mixBlendMode: 'normal' }}
    />
  );
}
