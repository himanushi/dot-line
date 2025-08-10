import { useEffect, useRef } from 'react';
import { Puzzle, Mark } from '../types';
import './PuzzleCanvas.css';

interface PuzzleCanvasProps {
  puzzle: Puzzle;
  size?: number;
}

const PuzzleCanvas = ({ puzzle, size = 600 }: PuzzleCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = size;
    canvas.height = size;

    ctx.clearRect(0, 0, size, size);

    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, size, size);

    drawContainer(ctx, puzzle.shape, size);

    puzzle.marks.forEach(mark => {
      drawMark(ctx, mark, size);
    });
  }, [puzzle, size]);

  const drawContainer = (ctx: CanvasRenderingContext2D, shape: string, size: number) => {
    const margin = size * 0.08;
    const containerSize = size - margin * 2;

    ctx.strokeStyle = '#333';
    ctx.lineWidth = Math.max(2, size / 200);

    if (shape === 'circle') {
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, containerSize / 2, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.strokeRect(margin, margin, containerSize, containerSize);
    }
  };

  const drawMark = (ctx: CanvasRenderingContext2D, mark: Mark, canvasSize: number) => {
    const x = mark.position.x * canvasSize;
    const y = mark.position.y * canvasSize;
    const size = Math.max(15, canvasSize / 24);

    ctx.fillStyle = mark.color;
    ctx.strokeStyle = mark.color;
    ctx.lineWidth = Math.max(2, canvasSize / 200);

    switch (mark.type) {
      case 'circle':
        ctx.beginPath();
        ctx.arc(x, y, size / 2, 0, Math.PI * 2);
        ctx.fill();
        break;

      case 'triangle':
        ctx.beginPath();
        ctx.moveTo(x, y - size / 2);
        ctx.lineTo(x - size / 2, y + size / 2);
        ctx.lineTo(x + size / 2, y + size / 2);
        ctx.closePath();
        ctx.fill();
        break;

      case 'square':
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
        break;

      case 'star':
        drawStar(ctx, x, y, 5, size / 2, size / 4);
        ctx.fill();
        break;

      case 'diamond':
        ctx.beginPath();
        ctx.moveTo(x, y - size / 2);
        ctx.lineTo(x + size / 2, y);
        ctx.lineTo(x, y + size / 2);
        ctx.lineTo(x - size / 2, y);
        ctx.closePath();
        ctx.fill();
        break;

      case 'cross':
        ctx.beginPath();
        ctx.moveTo(x - size / 2, y);
        ctx.lineTo(x + size / 2, y);
        ctx.moveTo(x, y - size / 2);
        ctx.lineTo(x, y + size / 2);
        ctx.stroke();
        break;

      case 'heart':
        drawHeart(ctx, x, y, size * 0.7);
        ctx.fill();
        break;

      case 'pentagon':
        drawPolygon(ctx, x, y, 5, size / 2);
        ctx.fill();
        break;

      case 'hexagon':
        drawPolygon(ctx, x, y, 6, size / 2);
        ctx.fill();
        break;

      case 'plus':
        drawPlus(ctx, x, y, size);
        ctx.fill();
        break;
    }
  };

  const drawHeart = (ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) => {
    ctx.beginPath();
    const topCurveHeight = radius * 0.3;
    // ハートを少し上にずらして中心を調整
    const offsetY = y - radius * 0.2;
    ctx.moveTo(x, offsetY + topCurveHeight);
    // Left side of heart
    ctx.bezierCurveTo(x, offsetY, x - radius / 2, offsetY, x - radius / 2, offsetY + topCurveHeight);
    ctx.bezierCurveTo(x - radius / 2, offsetY + (radius + topCurveHeight) / 2, x, offsetY + (radius + topCurveHeight) / 2, x, offsetY + radius);
    // Right side of heart
    ctx.bezierCurveTo(x, offsetY + (radius + topCurveHeight) / 2, x + radius / 2, offsetY + (radius + topCurveHeight) / 2, x + radius / 2, offsetY + topCurveHeight);
    ctx.bezierCurveTo(x + radius / 2, offsetY, x, offsetY, x, offsetY + topCurveHeight);
    ctx.closePath();
  };

  const drawPolygon = (ctx: CanvasRenderingContext2D, x: number, y: number, sides: number, radius: number) => {
    const angle = (Math.PI * 2) / sides;
    ctx.beginPath();
    ctx.moveTo(x + radius * Math.cos(0), y + radius * Math.sin(0));
    for (let i = 1; i <= sides; i++) {
      ctx.lineTo(x + radius * Math.cos(i * angle), y + radius * Math.sin(i * angle));
    }
    ctx.closePath();
  };

  const drawPlus = (ctx: CanvasRenderingContext2D, x: number, y: number, size: number) => {
    const thickness = size / 3;
    const length = size / 2;
    
    ctx.beginPath();
    // 横の部分
    ctx.rect(x - length, y - thickness / 2, length * 2, thickness);
    // 縦の部分
    ctx.rect(x - thickness / 2, y - length, thickness, length * 2);
    ctx.closePath();
  };

  const drawStar = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    spikes: number,
    outerRadius: number,
    innerRadius: number
  ) => {
    let rot = Math.PI / 2 * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;

    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);

    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;

      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }

    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
  };

  return (
    <canvas
      ref={canvasRef}
      className="puzzle-canvas"
      width={size}
      height={size}
      style={{ width: size, height: size }}
    />
  );
};

export default PuzzleCanvas;