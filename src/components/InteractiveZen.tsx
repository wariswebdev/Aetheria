/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import * as React from 'react';
import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Moon, Trash2, ArrowRightCircle, Sparkles, RefreshCw } from 'lucide-react';

interface ZenStone {
  id: string;
  name: string;
  color: string;
  origin: string;
  x: number;
  y: number;
}

export default function InteractiveZen() {
  const [stones, setStones] = useState<ZenStone[]>([
    { id: 'basalt', name: 'Basalt Pebble', color: 'bg-zinc-700 shadow-lg', origin: 'Collected from active thermal fields of Iceland.', x: 120, y: 150 },
    { id: 'jade', name: 'River Jade', color: 'bg-emerald-800 shadow-md', origin: 'Sourced in swift, cold streams of New Zealand’s South Island.', x: 260, y: 100 },
    { id: 'slate', name: 'Alpine Slate', color: 'bg-zinc-500 shadow-sm', origin: 'Harvested from steep slate screes in Swiss high passes.', x: 380, y: 180 }
  ]);

  const [activeStone, setActiveStone] = useState<string | null>(null);
  const [zenInstruction, setZenInstruction] = useState('Gently drag the stones, or hold your cursor down to rake paths in the sand.');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDrawing = useRef(false);

  // Resize canvas cleanly according to container observer bounds
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (canvas && container) {
        // Set actual pixel dimensions to physical matching sizes
        canvas.width = container.clientWidth;
        canvas.height = 360;
        drawSandBase();
      }
    };

    const observer = new ResizeObserver(() => {
      resizeCanvas();
    });
    observer.observe(containerRef.current);

    // Initial load
    resizeCanvas();

    return () => {
      if (observer && containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, []);

  // Pre-drawn calming sand ridges
  const drawSandBase = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Soft warm sand cream base gradient
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, '#FAF6F0');
    grad.addColorStop(1, '#F2EBE1');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw peaceful horizontal parallel sand ridges to look raked
    ctx.strokeStyle = 'rgba(167, 137, 107, 0.15)';
    ctx.lineWidth = 1;
    for (let y = 10; y < canvas.height; y += 14) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x < canvas.width; x += 30) {
        // Subtle wavy noise in the ridges to appear authentic
        const wave = Math.sin(x * 0.05) * 2;
        ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }
  };

  // Drawing rake carvings on user drag
  const startRaking = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (activeStone) return; // ignore rake when dragging stone
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.strokeStyle = 'rgba(110, 83, 56, 0.12)';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawing.current = true;
    setZenInstruction('Flowing in rhythm. Carve your traces with intention.');
  };

  const rakeProgress = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Draw three concentric thin parallel rake curves simultaneously!
    ctx.lineTo(x, y);
    ctx.stroke();

    // Side rake curves
    ctx.strokeStyle = 'rgba(110, 83, 56, 0.08)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(110, 83, 56, 0.03)';
    ctx.fill();
  };

  const stopRaking = () => {
    isDrawing.current = false;
    setZenInstruction('Your trace settles. Sand represents physical impermanence.');
  };

  const handleClearGarden = () => {
    drawSandBase();
    setZenInstruction('A blank gravel canvas. Begin a new contemplation.');
  };

  // Drag and drop Stones physics
  const grabStone = (id: string) => {
    setActiveStone(id);
    const stoneObj = stones.find(s => s.id === id);
    if (stoneObj) {
      setZenInstruction(`Drifting the ${stoneObj.name}. Sourced: ${stoneObj.origin}`);
    }
  };

  const moveStoneOnSandbox = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!activeStone || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = Math.min(320, Math.max(30, e.clientY - rect.top)); // confine within box height

    setStones(prev =>
      prev.map(stone => (stone.id === activeStone ? { ...stone, x, y } : stone))
    );
  };

  const dropStone = () => {
    setActiveStone(null);
  };

  return (
    <section
      id="zen"
      className="py-24 md:py-36 bg-cream-50 overflow-hidden border-b border-cream-200"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Detailed instruction side Panel */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] tracking-[0.25em] font-mono text-earth-500 uppercase block">
              // PHYSICAL MINDFULNESS
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-earth-900 leading-tight">
              Sylvan Zen Sandbox
            </h2>
            <p className="text-sm text-earth-700 font-light leading-relaxed">
              Karesansui represents the cosmos through sand ripples (water currents) and raw stones (mountains). 
              Take a moment to quiet your screen time. Rearrange the geologic relics, or drag your finger across 
              the warm sand.
            </p>

            {/* Instruction read out card */}
            <div className="p-5 rounded-2xl bg-cream-100 border border-cream-205/60 space-y-3">
              <span className="text-[9px] tracking-wider font-mono text-earth-400 block">// OBSERVED COGNITION</span>
              <p className="text-xs italic text-earth-800 leading-relaxed font-light">
                "{zenInstruction}"
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4">
              <button
                id="clear-zen-garden"
                onClick={handleClearGarden}
                className="flex items-center gap-2 px-5 py-3 rounded-full text-xs font-sans font-medium tracking-widest uppercase text-earth-700 hover:text-earth-900 border border-earth-200 hover:border-earth-300 bg-cream-50 transition-all cursor-pointer focus:outline-hidden"
              >
                <RefreshCw className="w-4 h-4 text-earth-550" />
                <span>Rerake Gravel</span>
              </button>
            </div>
          </div>

          {/* Sandbox Canvas area */}
          <div className="lg:col-span-7 space-y-4">
            <div
              id="karesansui-canvas-container"
              ref={containerRef}
              onMouseMove={moveStoneOnSandbox}
              onMouseUp={dropStone}
              onMouseLeave={dropStone}
              className="relative w-full h-[360px] rounded-3xl overflow-hidden border border-cream-300 shadow-inner bg-cream-100 cursor-crosshair select-none"
            >
              {/* Interaction Canvas */}
              <canvas
                id="karesansui-sand-canvas"
                ref={canvasRef}
                onMouseDown={startRaking}
                onMouseMove={rakeProgress}
                onMouseUp={stopRaking}
                className="absolute inset-0"
              />

              {/* Absolute Geological Stones */}
              {stones.map((stone) => (
                <div
                  id={`zen-stone-${stone.id}`}
                  key={stone.id}
                  className="absolute cursor-grab active:cursor-grabbing"
                  style={{
                    left: stone.x - 28,
                    top: stone.y - 28,
                    transform: 'translate(-50%, -50%)',
                    zIndex: activeStone === stone.id ? 40 : 20,
                  }}
                  onMouseDown={() => grabStone(stone.id)}
                >
                  {/* Visual nested pebble */}
                  <div className={`w-14 h-11 rounded-full ${stone.color} transition-transform active:scale-110 flex items-center justify-center text-cream-50/20`}>
                    <Moon className="w-3 h-3 text-cream-50/10" />
                  </div>
                  
                  {/* Subtle water ripple ring indicator matching slow wind */}
                  <div className="absolute inset-x-[-10px] inset-y-[-10px] rounded-full border border-dashed border-earth-500/10 pointer-events-none animate-spin-slow" />
                </div>
              ))}

              {/* Scale bar overlay */}
              <div className="absolute bottom-4 left-4 z-25 text-[8px] font-mono tracking-widest text-earth-400">
                [ CONTEMPLATIVE SANDBOX - SCALE 1:1 ]
              </div>
            </div>
            
            {/* Legend for geological rocks */}
            <div className="grid grid-cols-3 gap-4">
              {stones.map((st) => (
                <div key={st.id} className="text-left py-2 px-3 border border-cream-205/40 rounded-lg">
                  <span className="text-[9px] font-mono font-bold text-earth-800 block">{st.name}</span>
                  <span className="text-[8px] text-earth-505 font-light leading-snug line-clamp-1">{st.origin}</span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
