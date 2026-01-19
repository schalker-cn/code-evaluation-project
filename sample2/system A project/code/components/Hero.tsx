
export const Hero: React.FC = () => {
  return (
    <section className="hero">
      <img
        className="hero-img"
        src="https://dummyimage.com/1400x380/0606fc/0606fc&text=1"
        alt="hero"
      />
      <div className="hero-content">
        <div className="hero-small">BE LIGHT ON YOUR FEET</div>
        <h1 className="hero-title">Portable Bestsellers</h1>
        <p className="hero-sub">See our widest selection of electronics</p>
        <button className="hero-btn">
          <span className="git-dot" /> Github Repository
        </button>
      </div>
    </section>
  );
};
