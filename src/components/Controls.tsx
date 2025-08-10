import { Difficulty, ShapeType } from '../types';
import './Controls.css';

interface ControlsProps {
  difficulty: Difficulty;
  shape: ShapeType;
  pairCount: number;
  onDifficultyChange: (difficulty: Difficulty) => void;
  onShapeChange: (shape: ShapeType) => void;
  onPairCountChange: (count: number) => void;
  onGenerate: () => void;
  onPrint: () => void;
}

const Controls = ({
  difficulty,
  shape,
  pairCount,
  onDifficultyChange,
  onShapeChange,
  onPairCountChange,
  onGenerate,
  onPrint,
}: ControlsProps) => {
  return (
    <div className="controls no-print">
      <div className="control-group">
        <label htmlFor="difficulty">難易度:</label>
        <select
          id="difficulty"
          value={difficulty}
          onChange={(e) => onDifficultyChange(e.target.value as Difficulty)}
          className="select"
        >
          <option value="easy">かんたん</option>
          <option value="medium">ふつう</option>
          <option value="hard">むずかしい</option>
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="shape">図形の形:</label>
        <select
          id="shape"
          value={shape}
          onChange={(e) => onShapeChange(e.target.value as ShapeType)}
          className="select"
        >
          <option value="circle">丸</option>
          <option value="square">四角</option>
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="pairCount">マーク数:</label>
        <select
          id="pairCount"
          value={pairCount}
          onChange={(e) => onPairCountChange(Number(e.target.value))}
          className="select"
        >
          <option value="2">2ペア（4個）</option>
          <option value="3">3ペア（6個）</option>
          <option value="4">4ペア（8個）</option>
          <option value="5">5ペア（10個）</option>
          <option value="6">6ペア（12個）</option>
          <option value="7">7ペア（14個）</option>
          <option value="8">8ペア（16個）</option>
          <option value="9">9ペア（18個）</option>
          <option value="10">10ペア（20個）</option>
        </select>
      </div>

      <button onClick={onGenerate} className="btn btn-primary">
        問題を生成
      </button>
      
      <button onClick={onPrint} className="btn btn-secondary">
        印刷
      </button>
    </div>
  );
};

export default Controls;