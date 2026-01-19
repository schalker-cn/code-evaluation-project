
export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">MEDUSA STORE</div>
        <div className="footer-columns">
          <div className="col">
            <div className="col-title">Categories</div>
            <a className="col-link" href="#">Accessories</a>
            <a className="col-link" href="#">Laptops</a>
            <a className="col-link" href="#">Monitors</a>
            <a className="col-link" href="#">Phones</a>
          </div>
          <div className="col">
            <div className="col-title">Collections</div>
            <a className="col-link" href="#">Featured</a>
          </div>
          <div className="col">
            <div className="col-title">Medusa</div>
            <a className="col-link" href="#">GitHub</a>
            <a className="col-link" href="#">Documentation</a>
            <a className="col-link" href="#">Source code</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 Medusa Store. All rights reserved.
      </div>
    </footer>
  );
};
