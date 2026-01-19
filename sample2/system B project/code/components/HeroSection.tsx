// /src/components/HeroSection.tsx
const HeroSection: React.FC = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-image">
          <img
            src="https://dummyimage.com/1200x600/0606fc/0606fc&text=1"
            alt="Portable Bestsellers"
          />
        </div>
        <div className="hero-text">
          <div className="tagline">BE LIGHT ON YOUR FEET</div>
          <h1>Portable Bestsellers</h1>
          <p>See our widest selection of electronics</p>
          <button className="github-button">
            <span className="github-icon">🔗</span>
            Github Repository
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
