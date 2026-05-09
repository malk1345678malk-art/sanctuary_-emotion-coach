import React, { useEffect, useRef } from 'react';
import { EmotionEntry, EmotionType } from '../types/diary';

interface Props {
  entries: EmotionEntry[];
}

const POSITIVE_EMOTIONS: EmotionType[] = ['excited', 'joyful', 'grateful', 'energized'];
const NEGATIVE_EMOTIONS: EmotionType[] = ['stressed', 'irritated', 'anxious', 'hurt', 'guilty'];

const EmotionGarden: React.FC<Props> = ({ entries }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      // Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, '#f8f4ff');
      sky.addColorStop(1, '#eaddff');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      // Soil
      ctx.fillStyle = '#8d7a6633';
      ctx.fillRect(0, height - 40, width, 40);

      const recentEntries = entries.slice(-10);
      const spacing = width / (recentEntries.length + 1);

      recentEntries.forEach((entry, i) => {
        const x = spacing * (i + 1);
        const yBase = height - 40;
        const intensityMult = entry.intensity === 'high' ? 1.5 : entry.intensity === 'normal' ? 1 : 0.6;
        const habitBonus = (entry.habits.length / 12) * 0.5;
        const growthHeight = 60 * intensityMult * (1 + habitBonus);
        
        ctx.save();
        ctx.translate(x, yBase);

        const isPositive = POSITIVE_EMOTIONS.includes(entry.emotion);
        const isNegative = NEGATIVE_EMOTIONS.includes(entry.emotion);

        // Habit "Nutrients" influence color saturation
        const saturation = 50 + (entry.habits.length * 4);
        const color = isPositive ? `hsl(140, ${saturation}%, 45%)` : `hsl(30, ${saturation}%, 40%)`;

        // Draw Stem
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        if (isNegative) {
            // Drooping stem
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(10, -growthHeight/2, -10, -growthHeight);
        } else {
            // Upward stem
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -growthHeight);
        }
        ctx.stroke();

        if (isPositive) {
            // Bloom
            ctx.fillStyle = `hsl(${280 + i * 10}, 70%, 60%)`;
            for (let j = 0; j < 5; j++) {
                ctx.rotate((Math.PI * 2) / 5);
                ctx.beginPath();
                ctx.ellipse(10, 0, 8, 4, 0, 0, Math.PI * 2);
                ctx.fill();
            }
        } else {
            // Drooping leaves
            ctx.fillStyle = `hsl(35, 40%, 30%)`;
            ctx.beginPath();
            ctx.ellipse(-5, -growthHeight + 5, 8, 4, Math.PI/4, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
      });
    };

    render();
  }, [entries]);

  return (
    <canvas 
      ref={canvasRef} 
      width={400} 
      height={300} 
      className="w-full h-auto rounded-2xl bg-white shadow-inner"
    />
  );
};

export default EmotionGarden;
