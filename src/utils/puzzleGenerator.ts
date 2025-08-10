import { Puzzle, PuzzleConfig, Mark, Position, MarkType } from '../types';

const MARK_TYPES: MarkType[] = ['circle', 'triangle', 'square', 'star', 'diamond', 'cross', 'heart', 'pentagon', 'hexagon', 'plus'];
const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57', '#9B59B6', '#FF8C42', '#A8E6CF', '#FFD3B6', '#FFAAA5', '#E74C3C', '#3498DB', '#2ECC71', '#F39C12', '#9013FE', '#00E676', '#FF5722', '#607D8B', '#795548', '#FFC107'];

export const generatePuzzle = (config: PuzzleConfig): Puzzle => {
  const { difficulty, shape, pairCount = 3 } = config;
  
  const marks: Mark[] = [];
  
  const positions = generateSolvablePositions(shape, difficulty, pairCount);
  
  const usedColors = COLORS.slice(0, pairCount);
  const usedMarkTypes = MARK_TYPES.slice(0, pairCount);
  
  for (let i = 0; i < pairCount; i++) {
    const pairId = `pair-${i}`;
    const markType = usedMarkTypes[i];
    const color = usedColors[i];
    
    marks.push({
      id: `mark-${i * 2}`,
      type: markType,
      position: positions[i][0],
      color,
      pairId,
    });
    
    marks.push({
      id: `mark-${i * 2 + 1}`,
      type: markType,
      position: positions[i][1],
      color,
      pairId,
    });
  }
  
  return {
    shape,
    marks,
    size: 600,
    difficulty,
  };
};

const generateSolvablePositions = (
  shape: string,
  difficulty: string,
  pairCount: number
): Position[][] => {
  if (difficulty === 'easy') {
    return generateEasyPositions(shape, pairCount);
  } else if (difficulty === 'medium') {
    return generateMediumPositions(shape, pairCount);
  } else {
    return generateHardPositions(shape, pairCount);
  }
};

const generateEasyPositions = (shape: string, pairCount: number): Position[][] => {
  return generatePositionsWithWallConstraints(shape, pairCount, 0.3, 0.18); // 30%のペアに壁マークを配置、最小距離0.18
};

const generatePositionsWithWallConstraints = (shape: string, pairCount: number, wallPairRatio: number, minDistance: number = 0.15): Position[][] => {
  const maxAttempts = 100;
  let attempts = 0;
  
  while (attempts < maxAttempts) {
    attempts++;
    const pairs: Position[][] = [];
    const allPositions: Position[] = [];
    const wallPairCount = Math.floor(pairCount * wallPairRatio);
    
    if (shape === 'circle') {
      // 壁付きペアを生成
      for (let i = 0; i < wallPairCount; i++) {
        let wallPos: Position, innerPos: Position;
        let pairAttempts = 0;
        
        do {
          const wallAngle = Math.random() * Math.PI * 2;
          const innerAngle = Math.random() * Math.PI * 2;
          const innerRadius = 0.1 + Math.random() * 0.2;
          
          wallPos = {
            x: 0.5 + 0.35 * Math.cos(wallAngle),
            y: 0.5 + 0.35 * Math.sin(wallAngle)
          };
          
          innerPos = {
            x: 0.5 + innerRadius * Math.cos(innerAngle),
            y: 0.5 + innerRadius * Math.sin(innerAngle)
          };
          
          pairAttempts++;
        } while (
          pairAttempts < 50 &&
          (allPositions.some(pos => distance(pos, wallPos) < minDistance) ||
           allPositions.some(pos => distance(pos, innerPos) < minDistance))
        );
        
        if (pairAttempts < 50) {
          pairs.push([wallPos, innerPos]);
          allPositions.push(wallPos, innerPos);
        }
      }
      
      // 内部のペア
      const innerPairCount = pairCount - wallPairCount;
      for (let i = 0; i < innerPairCount; i++) {
        let pos1: Position, pos2: Position;
        let pairAttempts = 0;
        
        do {
          const angle1 = Math.random() * Math.PI * 2;
          const angle2 = Math.random() * Math.PI * 2;
          const radius1 = 0.1 + Math.random() * 0.25;
          const radius2 = 0.1 + Math.random() * 0.25;
          
          pos1 = {
            x: 0.5 + radius1 * Math.cos(angle1),
            y: 0.5 + radius1 * Math.sin(angle1)
          };
          
          pos2 = {
            x: 0.5 + radius2 * Math.cos(angle2),
            y: 0.5 + radius2 * Math.sin(angle2)
          };
          
          pairAttempts++;
        } while (
          pairAttempts < 50 &&
          (allPositions.some(pos => distance(pos, pos1) < minDistance) ||
           allPositions.some(pos => distance(pos, pos2) < minDistance))
        );
        
        if (pairAttempts < 50) {
          pairs.push([pos1, pos2]);
          allPositions.push(pos1, pos2);
        }
      }
    } else {
      const wallPositions = generateWallPositions();
      const innerGrid = generateSquareGrid();
      shuffle(wallPositions);
      shuffle(innerGrid);
      
      // 壁付きペアを生成
      for (let i = 0; i < wallPairCount && wallPositions.length > 0; i++) {
        const wallPos = wallPositions.pop()!;
        
        // 最小距離を満たす内部位置を探す
        let innerPos: Position | null = null;
        for (let j = innerGrid.length - 1; j >= 0; j--) {
          const candidate = { x: innerGrid[j][0], y: innerGrid[j][1] };
          
          if (allPositions.every(pos => distance(pos, wallPos) >= minDistance && distance(pos, candidate) >= minDistance) &&
              distance(wallPos, candidate) >= minDistance) {
            innerPos = candidate;
            innerGrid.splice(j, 1);
            break;
          }
        }
        
        if (innerPos) {
          pairs.push([wallPos, innerPos]);
          allPositions.push(wallPos, innerPos);
        }
      }
      
      // 内部のペア
      const innerPairCount = pairCount - wallPairCount;
      for (let i = 0; i < innerPairCount && innerGrid.length >= 2; i++) {
        let pos1: Position | null = null;
        let pos2: Position | null = null;
        
        // 最初の位置を探す
        for (let j = innerGrid.length - 1; j >= 0; j--) {
          const candidate = { x: innerGrid[j][0], y: innerGrid[j][1] };
          if (allPositions.every(pos => distance(pos, candidate) >= minDistance)) {
            pos1 = candidate;
            innerGrid.splice(j, 1);
            break;
          }
        }
        
        // 二番目の位置を探す
        if (pos1) {
          for (let j = innerGrid.length - 1; j >= 0; j--) {
            const candidate = { x: innerGrid[j][0], y: innerGrid[j][1] };
            if (allPositions.every(pos => distance(pos, candidate) >= minDistance) &&
                distance(pos1, candidate) >= minDistance) {
              pos2 = candidate;
              innerGrid.splice(j, 1);
              break;
            }
          }
        }
        
        if (pos1 && pos2) {
          pairs.push([pos1, pos2]);
          allPositions.push(pos1, pos2);
        }
      }
    }
    
    if (pairs.length === pairCount) {
      return pairs;
    }
  }
  
  // フォールバック: 最小距離を緩めて再試行
  if (minDistance > 0.1) {
    return generatePositionsWithWallConstraints(shape, pairCount, wallPairRatio, minDistance * 0.8);
  }
  
  // 最後の手段: グリッドベースの配置
  return generateGridBasedPositions(shape, pairCount, wallPairRatio);
};

const generateGridBasedPositions = (shape: string, pairCount: number, wallPairRatio: number): Position[][] => {
  const pairs: Position[][] = [];
  const wallPairCount = Math.floor(pairCount * wallPairRatio);
  
  if (shape === 'circle') {
    // 円形のグリッドベース配置
    const angles = [];
    for (let i = 0; i < pairCount * 2; i++) {
      angles.push((i / (pairCount * 2)) * Math.PI * 2);
    }
    shuffle(angles);
    
    for (let i = 0; i < pairCount; i++) {
      const angle1 = angles[i * 2];
      const angle2 = angles[i * 2 + 1];
      const isWallPair = i < wallPairCount;
      
      if (isWallPair) {
        pairs.push([
          {
            x: 0.5 + 0.35 * Math.cos(angle1),
            y: 0.5 + 0.35 * Math.sin(angle1)
          },
          {
            x: 0.5 + 0.2 * Math.cos(angle2),
            y: 0.5 + 0.2 * Math.sin(angle2)
          }
        ]);
      } else {
        pairs.push([
          {
            x: 0.5 + 0.15 * Math.cos(angle1),
            y: 0.5 + 0.15 * Math.sin(angle1)
          },
          {
            x: 0.5 + 0.25 * Math.cos(angle2),
            y: 0.5 + 0.25 * Math.sin(angle2)
          }
        ]);
      }
    }
  } else {
    const grid = generateSquareGrid();
    const wallPositions = generateWallPositions();
    shuffle(grid);
    shuffle(wallPositions);
    
    for (let i = 0; i < pairCount; i++) {
      const isWallPair = i < wallPairCount && wallPositions.length > 0;
      
      if (isWallPair) {
        const wallPos = wallPositions.pop()!;
        const gridPos = grid.pop()!;
        pairs.push([wallPos, { x: gridPos[0], y: gridPos[1] }]);
      } else {
        if (grid.length >= 2) {
          const pos1 = grid.pop()!;
          const pos2 = grid.pop()!;
          pairs.push([
            { x: pos1[0], y: pos1[1] },
            { x: pos2[0], y: pos2[1] }
          ]);
        }
      }
    }
  }
  
  return pairs;
};

const generateWallPositions = (): Position[] => {
  const positions: Position[] = [];
  const margin = 0.08; // 壁マークは境界線の上に配置
  
  // 上下の壁
  for (let i = 0; i < 8; i++) {
    const x = margin + (i / 7) * (1 - margin * 2);
    positions.push({ x, y: margin }); // 上
    positions.push({ x, y: 1 - margin }); // 下
  }
  
  // 左右の壁
  for (let i = 1; i < 7; i++) {
    const y = margin + (i / 7) * (1 - margin * 2);
    positions.push({ x: margin, y }); // 左
    positions.push({ x: 1 - margin, y }); // 右
  }
  
  return positions;
};

const generateSquareGrid = (): number[][] => {
  return [
    [0.18, 0.18], [0.35, 0.18], [0.50, 0.18], [0.65, 0.18], [0.82, 0.18], // 内部マークは壁から少し離す
    [0.18, 0.30], [0.35, 0.30], [0.50, 0.30], [0.65, 0.30], [0.82, 0.30],
    [0.18, 0.50], [0.35, 0.50], [0.50, 0.50], [0.65, 0.50], [0.82, 0.50],
    [0.18, 0.70], [0.35, 0.70], [0.50, 0.70], [0.65, 0.70], [0.82, 0.70],
    [0.18, 0.82], [0.35, 0.82], [0.50, 0.82], [0.65, 0.82], [0.82, 0.82]
  ];
};

const shuffle = <T>(array: T[]): void => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
};

const generateMediumPositions = (shape: string, pairCount: number): Position[][] => {
  return generatePositionsWithWallConstraints(shape, pairCount, 0.5, 0.15); // 50%のペアに壁マークを配置、最小距離0.15
};

const generateHardPositions = (shape: string, pairCount: number): Position[][] => {
  return generatePositionsWithWallConstraints(shape, pairCount, 0.7, 0.12); // 70%のペアに壁マークを配置、最小距離0.12
};

const distance = (p1: Position, p2: Position): number => {
  const dx = p1.x - p2.x;
  const dy = p1.y - p2.y;
  return Math.sqrt(dx * dx + dy * dy);
};