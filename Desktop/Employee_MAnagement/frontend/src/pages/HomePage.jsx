import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="home-page">
      <div className="home-topline"><span className="eyebrow"><i /> PEOPLE OPERATIONS</span><span className="today-label">YOUR WORKSPACE, AT A GLANCE</span></div>
      <div className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow hero-eyebrow">WELCOME TO PEOPLEDESK</span>
          <h1>Good work starts<br />with <span>great people.</span></h1>
          <p>One calm, clear place to manage your team. Keep employee information organized and your people operations moving.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/dashboard">Explore dashboard <span>→</span></Link>
            <Link className="button button-quiet" to="/employees/new">Add a teammate <span>↗</span></Link>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-ring ring-one" /><div className="art-ring ring-two" />
          <div className="art-card art-card-back"><span className="art-dots">•••</span><span className="art-line" /><span className="art-line short" /></div>
          <div className="art-card art-card-front">
            <div className="art-card-top"><span className="art-avatar">✳</span><span className="art-badge">TEAM</span></div>
            <span className="art-title">People first.</span><span className="art-subtitle">A better day at work starts here.</span>
            <div className="art-people"><i>J</i><i>A</i><i>M</i><i>+</i><span>your team</span></div>
          </div>
          <span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✦</span>
          <div className="art-caption"><span className="caption-dot" /> A little more human, every day</div>
        </div>
      </div>
      <div className="home-bottom">
        <div className="bottom-intro"><span className="eyebrow">THE ESSENTIALS</span><h2>Less admin.<br /><span>More momentum.</span></h2></div>
        <Link className="feature-card" to="/employees">
          <span className="feature-icon feature-blue">↗</span><span className="feature-label">01 / YOUR TEAM</span>
          <strong>People, at a glance.</strong><span className="feature-description">Find the details you need, right when you need them.</span>
          <span className="feature-arrow">→</span>
        </Link>
        <Link className="feature-card" to="/dashboard">
          <span className="feature-icon feature-orange">◷</span><span className="feature-label">02 / THE BIG PICTURE</span>
          <strong>See how things are going.</strong><span className="feature-description">A thoughtful overview of your team and its growth.</span>
          <span className="feature-arrow">→</span>
        </Link>
        <Link className="feature-card" to="/employees/new">
          <span className="feature-icon feature-green">＋</span><span className="feature-label">03 / A NEW CHAPTER</span>
          <strong>Make room for someone new.</strong><span className="feature-description">Bring a new teammate into your workspace.</span>
          <span className="feature-arrow">→</span>
        </Link>
      </div>
    </section>
  );
}
