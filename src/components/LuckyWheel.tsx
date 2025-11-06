"use client";

import { useState, useRef, useEffect } from "react";

interface Prize {
  id: string;
  name: string;
  color?: string;
}

interface LuckyWheelProps {
  prizes: Prize[];
  onComplete?: (winner: Prize) => void;
}

export default function LuckyWheel({ prizes, onComplete }: LuckyWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const colors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#FFA07A",
    "#98D8C8",
    "#F7DC6F",
    "#BB8FCE",
    "#85C1E2",
  ];

  useEffect(() => {
    drawWheel();
  }, [prizes]);

  const drawWheel = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 10;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const arc = (2 * Math.PI) / prizes.length;

    prizes.forEach((prize, index) => {
      const angle = index * arc;

      // Draw slice
      ctx.beginPath();
      ctx.fillStyle = prize.color || colors[index % colors.length];
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, angle, angle + arc);
      ctx.lineTo(centerX, centerY);
      ctx.fill();

      // Draw border
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw text
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(angle + arc / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#fff";
      ctx.font = "bold 16px Arial";
      ctx.shadowColor = "rgba(0,0,0,0.5)";
      ctx.shadowBlur = 3;
      ctx.fillText(prize.name, radius - 20, 10);
      ctx.restore();
    });

    // Draw center circle
    ctx.beginPath();
    ctx.fillStyle = "#fff";
    ctx.arc(centerX, centerY, 30, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  const spin = () => {
    if (isSpinning) return;

    setIsSpinning(true);

    // Random number of rotations (5-10) plus random angle
    const winnerIndex = Math.floor(Math.random() * prizes.length);
    const arc = 360 / prizes.length;
    const randomRotations = 5 + Math.random() * 5;
    const targetRotation = randomRotations * 360 + (360 - winnerIndex * arc - arc / 2);

    setRotation(rotation + targetRotation);

    setTimeout(() => {
      setIsSpinning(false);
      if (onComplete) {
        onComplete(prizes[winnerIndex]);
      }
    }, 4000);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        {/* Pointer */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10">
          <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-red-500"></div>
        </div>

        {/* Wheel */}
        <div
          className="transition-transform duration-[4000ms] ease-out"
          style={{
            transform: `rotate(${rotation}deg)`,
            transitionTimingFunction: "cubic-bezier(0.17, 0.67, 0.12, 0.99)",
          }}
        >
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            className="rounded-full shadow-2xl"
          />
        </div>
      </div>

      <button
        onClick={spin}
        disabled={isSpinning}
        className={`px-8 py-4 rounded-full text-xl font-bold text-white shadow-lg transform transition-all ${
          isSpinning
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 hover:scale-105"
        }`}
      >
        {isSpinning ? "抽獎中..." : "開始抽獎 🎉"}
      </button>
    </div>
  );
}
