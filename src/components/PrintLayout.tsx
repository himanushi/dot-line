import { Puzzle } from '../types';
import PuzzleCanvas from './PuzzleCanvas';
import './PrintLayout.css';

interface PrintLayoutProps {
  puzzles: Puzzle[];
}

const PrintLayout = ({ puzzles }: PrintLayoutProps) => {
  const page1Puzzles = puzzles.slice(0, 9);
  const page2Puzzles = puzzles.slice(9, 18);

  if (puzzles.length === 0) {
    return (
      <div className="print-layout">
        <div className="print-page">
          <div className="placeholder">
            「問題を生成」ボタンをクリックして18問の問題を生成してください
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="print-layout">
      <div className="print-page">
        <div className="page-header">
          <h1>dot line - 脳トレプリント</h1>
          <p className="page-subtitle">同じマークを線で結んでください。線は交差してはいけません。</p>
        </div>
        <div className="print-grid">
          {page1Puzzles.map((puzzle, index) => (
            <div key={index} className="print-puzzle">
              <div className="print-puzzle-number">問題 {index + 1}</div>
              <PuzzleCanvas puzzle={puzzle} size={220} />
            </div>
          ))}
        </div>
        <div className="page-footer">
          <p>ページ 1 / 2</p>
        </div>
      </div>

      {page2Puzzles.length > 0 && (
        <div className="print-page">
          <div className="page-header">
            <h1>dot line - 脳トレプリント</h1>
            <p className="page-subtitle">同じマークを線で結んでください。線は交差してはいけません。</p>
          </div>
          <div className="print-grid">
            {page2Puzzles.map((puzzle, index) => (
              <div key={index + 9} className="print-puzzle">
                <div className="print-puzzle-number">問題 {index + 10}</div>
                <PuzzleCanvas puzzle={puzzle} size={220} />
              </div>
            ))}
          </div>
          <div className="page-footer">
            <p>ページ 2 / 2</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PrintLayout;