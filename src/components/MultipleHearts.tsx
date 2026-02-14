import React, { useEffect, useRef, useCallback, useState } from 'react';

interface Heart {
  id: number;
  x: number;      // позиция на canvas
  y: number;
  scale: number;  // размер
  color: string;
  points: { x: number; y: number }[];
  isClicked: boolean;
}

const MultipleHearts: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [nextId, setNextId] = useState(0);

  // Создаем новое сердце
  const createHeart = useCallback((x: number, y: number) => {
    const points = [];
    for (let t = 0; t < 2 * Math.PI; t += 0.1) {
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
      points.push({ x: hx, y: hy });
    }

    return {
      id: nextId,
      x,
      y,
      scale: 0.5 + Math.random() * 0.5,
      color: `hsl(${Math.random() * 20 + 340}, 70%, 60%)`,
      points,
      isClicked: false
    };
  }, [nextId]);

  // Добавляем сердце по клику
  setTimeout(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const canvasX = (Math.random() * canvas.height) * scaleX;
    const canvasY = (Math.random() * canvas.width) * scaleY;

    console.log(`x: ${canvasX}, y: ${canvasY}`)

    const newHeart = createHeart(canvasX, canvasY);
    setHearts(prev => [...prev, newHeart]);
  }, 1000)

  // Проверка клика по конкретному сердцу
  const checkHeartClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    const clickX = (e.clientX - rect.left) * scaleX;
    const clickY = (e.clientY - rect.top) * scaleY;

    // Идем с конца (последнее нарисованное = верхнее)
    for (let i = hearts.length - 1; i >= 0; i--) {
      const heart = hearts[i];

      // Проверяем попадание в bounding box сердца
      const heartLeft = heart.x - 40 * heart.scale;
      const heartRight = heart.x + 40 * heart.scale;
      const heartTop = heart.y - 40 * heart.scale;
      const heartBottom = heart.y + 40 * heart.scale;

      if (clickX > heartLeft && clickX < heartRight &&
        clickY > heartTop && clickY < heartBottom) {

        // Кликнули по сердцу!
        setHearts(prev => prev.map(h =>
          h.id === heart.id
            ? { ...h, isClicked: true }
            : h
        ));

        // Через секунду убираем эффект
        setTimeout(() => {
          setHearts(prev => prev.map(h =>
            h.id === heart.id
              ? { ...h, isClicked: false }
              : h
          ));
        }, 1000);

        break;
      }
    }
  }, [hearts]);

  // Отрисовка всех сердец
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      hearts.forEach(heart => {
        ctx.save();
        ctx.translate(heart.x, heart.y);
        ctx.scale(heart.scale, -heart.scale);

        // Рисуем сердце
        ctx.beginPath();
        ctx.moveTo(heart.points[0].x, heart.points[0].y);

        for (let i = 1; i < heart.points.length; i++) {
          ctx.lineTo(heart.points[i].x, heart.points[i].y);
        }

        ctx.closePath();

        // Стили
        if (heart.isClicked) {
          ctx.fillStyle = 'gold';
          ctx.shadowColor = 'gold';
          ctx.shadowBlur = 20;
        } else {
          ctx.fillStyle = heart.color;
          ctx.shadowColor = heart.color;
          ctx.shadowBlur = 10;
        }

        ctx.fill();
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animationFrameId);
  }, [hearts]);

  return (
    <div>
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        onClick={(e) => {
          checkHeartClick(e);    // проверяем клик по существующим
        }}
        style={{ border: '1px solid #ccc', cursor: 'crosshair' }}
      />
      <p>Кликай на пустое место — новое сердце</p>
      <p>Кликай на сердца — они загораются</p>
      <p>Всего сердец: {hearts.length}</p>
    </div>
  );
};

export default MultipleHearts;