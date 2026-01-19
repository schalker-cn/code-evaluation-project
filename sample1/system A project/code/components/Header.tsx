
export const Header: React.FC = () => {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-left">
          <span className="logo-dot" />
          <span className="brand">Medusa B2B Starter</span>
          <a className="nav-link" href="#">Products</a>
        </div>
        <div className="header-center">
          <input className="search" placeholder="Search for products" />
        </div>
        <div className="header-right">
          <a className="link">Quote</a>
          <div className="user">test</div>
          <div className="price">€1,098.00</div>
        </div>
      </div>
    </header>
  );
};
