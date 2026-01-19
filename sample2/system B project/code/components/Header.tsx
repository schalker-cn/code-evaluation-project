// /src/components/Header.tsx
interface HeaderProps {
  onQuoteClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onQuoteClick }) => {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">©</span>
          <span className="logo-text">Medusa B2B Starter</span>
        </div>
        <nav className="navigation">
          <ul>
            <li>
              <a href="#products">Products</a>
            </li>
          </ul>
        </nav>
        <div className="header-right">
          <div className="search-bar">
            <input type="text" placeholder="Search for products" />
          </div>
          <button className="quote-button" onClick={onQuoteClick}>
            <span className="quote-icon">💬</span>
            Quote
          </button>
          <div className="user-info">
            <span className="user-icon">👤</span>
            <span className="username">test</span>
          </div>
          <div className="cart-info">
            <span className="cart-icon">🛒</span>
            <span className="cart-total">€1,998.00</span>
            <span className="cart-count">2</span>
          </div>
        </div>
      </div>
      <div className="announcement-bar">
        <div className="announcement-content">
          <span className="info-icon">ℹ️</span>
          <span>Build your own B2B store with this starter: </span>
          <a
            href="https://github.com/medusajs/medusa"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Repo ↗
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
