import './Header.css';

const Header = () => {
  return (
    <header className="header no-print">
      <h1>dot line - 脳トレプリント生成ツール</h1>
      <p className="description">
        同じマークを線で結んでください。線は交差してはいけません。
      </p>
    </header>
  );
};

export default Header;