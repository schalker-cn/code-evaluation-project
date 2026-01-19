const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">Medusa B2B Starter</div>
        <nav className="nav-menu">
          <ul>
            <li>Products</li>
          </ul>
        </nav>
      </div>
      <div className="header-right">
        <div className="search-bar">
          <input type="text" placeholder="Search for products" />
        </div>
        <div className="header-actions">
          <span>Quote</span>
          <span>test</span>
          <span>
            €1,998.00 <span className="badge">2</span>
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
