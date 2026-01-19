const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <h3>MEDUSA STORE</h3>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Categories</h4>
            <ul>
              <li>Accessories</li>
              <li>Laptops</li>
              <li>Monitors</li>
              <li>Phones</li>
            </ul>
          </div>
        </div>

        <div className="footer-right">
          <p>© 2025 Medusa Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
