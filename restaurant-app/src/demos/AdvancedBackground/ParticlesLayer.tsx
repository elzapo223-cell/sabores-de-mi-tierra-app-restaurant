import React, { useCallback } from 'react';
import Particles from "@tsparticles/react";
import type { Container, Engine } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

interface ParticlesLayerProps {
  type: 'network' | 'gravity' | 'snow';
  density: number;
  color: string;
  speed: number;
}

export default function ParticlesLayer({ type, density, color, speed }: ParticlesLayerProps) {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const getOptions = () => {
    const baseOptions = {
      fpsLimit: 120,
      fullScreen: { enable: false },
      particles: {
        color: { value: color },
        opacity: { value: 0.5 },
      },
      detectRetina: true,
    };

    switch (type) {
      case 'network':
        return {
          ...baseOptions,
          particles: {
            ...baseOptions.particles,
            number: { value: density * 80, density: { enable: true } },
            links: {
              enable: true,
              distance: 150,
              color: color,
              opacity: 0.4,
              width: 1,
            },
            move: {
              enable: true,
              speed: speed,
              outModes: "bounce" as const,
            },
            size: { value: { min: 1, max: 3 } },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "grab" },
              onClick: { enable: true, mode: "push" },
            },
            modes: {
              grab: { distance: 140, links: { opacity: 1 } },
              push: { quantity: 4 },
            },
          },
        };

      case 'gravity':
        return {
          ...baseOptions,
          particles: {
            ...baseOptions.particles,
            number: { value: density * 50 },
            move: {
              enable: true,
              speed: speed * 2,
              direction: "bottom" as const,
              outModes: "out" as const,
            },
            size: { value: { min: 1, max: 5 } },
            opacity: {
              value: { min: 0.1, max: 0.5 },
              animation: {
                enable: true,
                speed: 1,
                sync: false,
              },
            },
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
            },
            modes: {
              repulse: { distance: 100, duration: 0.4 },
            },
          },
        };

      default:
        return baseOptions;
    }
  };

  return (
    <Particles
      id={`tsparticles-${type}`}
      init={particlesInit}
      options={getOptions()}
      className="absolute inset-0 z-10 pointer-events-none"
    />
  );
}
