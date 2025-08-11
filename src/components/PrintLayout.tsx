import { Puzzle } from '../types';
import PuzzleCanvas from './PuzzleCanvas';
import './PrintLayout.css';

interface PrintLayoutProps {
  puzzles: Puzzle[];
}

const PrintLayout = ({ puzzles }: PrintLayoutProps) => {
  // パズルの複雑さに応じて1ページの問題数を決定
  const pairCount = puzzles[0]?.marks.length / 2 || 3;
  const problemsPerPage = pairCount >= 6 ? 4 : 6; // 6ペア以上なら4問、未満なら6問
  
  const page1Puzzles = puzzles.slice(0, problemsPerPage);
  const page2Puzzles = puzzles.slice(problemsPerPage, problemsPerPage * 2);

  if (puzzles.length === 0) {
    return (
      <div className="print-layout">
        <div className="print-page">
          <div className="placeholder">
            「問題を生成」ボタンをクリックして問題を生成してください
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
        <div className={`print-grid ${problemsPerPage === 4 ? 'grid-2x2' : 'grid-3x2'}`}>
          {page1Puzzles.map((puzzle, index) => (
            <div key={index} className="print-puzzle">
              <div className="print-puzzle-number">問題 {index + 1}</div>
              <PuzzleCanvas puzzle={puzzle} size={problemsPerPage === 4 ? 350 : 220} />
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
          <div className={`print-grid ${problemsPerPage === 4 ? 'grid-2x2' : 'grid-3x2'}`}>
            {page2Puzzles.map((puzzle, index) => (
              <div key={index + problemsPerPage} className="print-puzzle">
                <div className="print-puzzle-number">問題 {index + problemsPerPage + 1}</div>
                <PuzzleCanvas puzzle={puzzle} size={problemsPerPage === 4 ? 350 : 220} />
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