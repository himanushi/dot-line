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
    // 6ペア以上の場合は1ページ4問×2ページ=8問、未満の場合は1ページ6問×2ページ=12問
    const totalProblems = pairCount >= 6 ? 8 : 12;
    for (let i = 0; i < totalProblems; i++) {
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