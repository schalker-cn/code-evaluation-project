// /src/components/Footer.tsx
const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <h3>MEDUSA STORE</h3>
        </div>
        <div className="footer-center">
          <div className="footer-column">
            <h4>Categories</h4>
            <ul>
              <li>
                <a href="#accessories">Accessories</a>
              </li>
              <li>
                <a href="#laptops">Laptops</a>
              </li>
              <li>
                <a href="#monitors">Monitors</a>
              </li>
              <li>
                <a href="#phones">Phones</a>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Collections</h4>
            <ul>
              <li>
                <a href="#featured">Featured</a>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Medusa</h4>
            <ul>
              <li>
                <a
                  href="https://github.com/medusajs/medusa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://docs.medusajs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Documentation
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/medusajs/medusa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source code
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-right">
          <div className="powered-by">
            <span>Powered by</span>
            <span className="powered-icons">
              <span className="icon">©</span>
              <span className="separator">&</span>
              <span className="icon">N</span>
            </span>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 Medusa Store. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
