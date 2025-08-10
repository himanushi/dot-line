import { useState } from 'react';
import Controls from './components/Controls';
import PrintLayout from './components/PrintLayout';
import { Difficulty, ShapeType, Puzzle } from './types';
import { generatePuzzle } from './utils/puzzleGenerator';
import './App.css';

function App() {
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [shape, setShape] = useState<ShapeType>('square');
  const [pairCount, setPairCount] = useState<number>(3);
  const [puzzles, setPuzzles] = useState<Puzzle[]>([]);

  const handleGenerate = () => {
    const newPuzzles: Puzzle[] = [];
    for (let i = 0; i < 18; i++) {
      newPuzzles.push(generatePuzzle({ difficulty, shape, pairCount }));
    }
    setPuzzles(newPuzzles);
  };

  const handlePrint = () => {
    if (puzzles.length === 0) {
      alert('先に問題を生成してください');
      return;
    }
    window.print();
  };

  return (
    <div className="app">
      <Controls
        difficulty={difficulty}
        shape={shape}
        pairCount={pairCount}
        onDifficultyChange={setDifficulty}
        onShapeChange={setShape}
        onPairCountChange={setPairCount}
        onGenerate={handleGenerate}
        onPrint={handlePrint}
      />
      <PrintLayout puzzles={puzzles} />
    </div>
  );
}

export default App;