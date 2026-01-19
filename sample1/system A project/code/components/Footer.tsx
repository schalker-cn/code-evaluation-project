
export const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="copy">MEDUSA STORE</div>
        <div className="links">
          <div className="col">
            <div className="title">Categories</div>
            <a>Accessories</a>
            <a>Laptops</a>
            <a>Monitors</a>
            <a>Phones</a>
          </div>
          <div className="col">
            <div className="title">Collections</div>
            <a>Featured</a>
          </div>
          <div className="col">
            <div className="title">Medusa</div>
            <a>GitHub</a>
            <a>Documentation</a>
            <a>Source code</a>
          </div>
        </div>
        <div className="powered">Powered by ● & ●</div>
      </div>
    </footer>
  );
};
