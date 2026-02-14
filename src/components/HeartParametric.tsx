import './HeartParametric.css';
import React, { useEffect, useRef, useCallback } from 'react';

interface Heart {
  x: number;
  y: number;
  scale: number;
  progress: number;
  color: string;
  timestamp: number;
  opacity: number; // Добавляем opacity в интерфейс
}

const HeartParametric: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heartsRef = useRef<Heart[]>([]);
  const pointsRef = useRef<{ x: number; y: number }[]>([]);
  const animationFrameRef = useRef<number>(null);

  // Генерируем точки сердца один раз при монтировании
  useEffect(() => {
    const points: { x: number; y: number; }[] = [];
    for (let t = 0; t < 2 * Math.PI; t += 0.1) {
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
      points.push({ x, y });
    }
    pointsRef.current = points;
  }, []);

  // Функция отрисовки
  const drawHeart = useCallback((
    ctx: CanvasRenderingContext2D,
    heart: Heart
  ) => {
    const points = pointsRef.current;
    if (points.length === 0) return;

    ctx.save();
    ctx.translate(heart.x, heart.y);
    ctx.scale(heart.scale / 2, -heart.scale / 2);

    ctx.globalAlpha = heart.opacity; // Используем opacity из объекта сердца

    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);

    for (let i = 1; i < Math.min(heart.progress, points.length); i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }

    ctx.closePath();
    ctx.strokeStyle = heart.color;
    ctx.lineWidth = 0.3;
    ctx.stroke();
    ctx.fillStyle = heart.color.replace(')', ', 0.3)').replace('rgb', 'rgba');
    ctx.fill();

    ctx.restore();
  }, []);

  // Анимация
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      if (!ctx || !canvas) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = Date.now();

      // Сначала обновляем все сердца
      heartsRef.current = heartsRef.current
        .map(heart => {
          const age = now - heart.timestamp;

          // Обновляем прогресс
          const updatedHeart = {
            ...heart,
            progress: Math.min(heart.progress + 1.5, pointsRef.current.length)
          };

          // Рассчитываем opacity на основе возраста
          if (age > 4000) {
            // Последняя секунда - плавно уменьшаем прозрачность
            return {
              ...updatedHeart,
              opacity: (5000 - age) / 1000 // От 1 до 0
            };
          } else {
            // Первые 4 секунды - полная непрозрачность
            return {
              ...updatedHeart,
              opacity: 1
            };
          }
        })
        .filter(heart => {
          const age = now - heart.timestamp;
          return age < 5000; // Удаляем только через 5 секунд
        });

      // Рисуем все сердца с их текущей opacity
      heartsRef.current.forEach(heart => {
        drawHeart(ctx, heart);
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [drawHeart]);

  // Функция для добавления сердца
  const addRandomHeart = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    heartsRef.current = [
      ...heartsRef.current,
      {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        scale: 3 + Math.random() * 5,
        progress: 1,
        color: `rgb(255, ${100 + Math.random() * 80}, ${100 + Math.random() * 80})`,
        timestamp: Date.now(),
        opacity: 1 // Начальная opacity
      }
    ];
  }, []);

  // Таймер для добавления сердец
  useEffect(() => {
    const interval = setInterval(addRandomHeart, 100);
    return () => clearInterval(interval);
  }, [addRandomHeart]);

  // Устанавливаем размер canvas при монтировании
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth - 100;
    canvas.height = window.innerHeight - 110;

    // Добавляем обработчик ресайза
    const handleResize = () => {
      canvas.width = window.innerWidth - 100;
      canvas.height = window.innerHeight - 110;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      onClick={addRandomHeart}
      style={{ cursor: 'pointer' }}
    />
  );
};

export default HeartParametric;