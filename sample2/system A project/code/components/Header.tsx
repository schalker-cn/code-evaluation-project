
type HeaderProps = {
  onQuoteClick: () => void;
};

export const Header: React.FC<HeaderProps> = ({ onQuoteClick }) => {
  return (
    <header className="header">
      <div className="brand">
        <span className="brand-dot" />
        <span>Medusa B2B Starter</span>
      </div>
      <div className="search-wrap">
        <input
          className="search-input"
          placeholder="Search for products"
          aria-label="Search for products"
        />
      </div>
      <div className="header-actions">
        <button className="quote-btn" onClick={onQuoteClick}>
          <span className="quote-dot" /> Quote
        </button>
        <div className="user">test</div>
        <div className="amount">€1,998.00</div>
      </div>
    </header>
  );
};
