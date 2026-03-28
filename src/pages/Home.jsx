import React from 'react';
import { Camera, Fish, Compass, ArrowRight, MessageSquare } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <img src="/marlin.png" alt="陽光の下でジャンプする魚" className="hero-bg" />
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="text-primary">光</span>を浴びて。<br/>
            最高の<span className="text-accent">瞬間</span>を釣る。
          </h1>
          <p className="hero-subtitle">
            The Deep Blue Adventure - 船釣りでしか味わえない非日常のロマンと感動を記録する。
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => window.location.href = '#latest-reports'}>
              最新の釣果を見る <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline" onClick={() => window.location.href = '/community'}>
              掲示板に参加する
            </button>
          </div>
        </div>
      </section>

      {/* Featured Catch Section */}
      <section id="latest-reports" className="featured-section">
        <div className="section-header">
          <h2 className="section-title">Latest Catch</h2>
          <p className="section-desc">海からの最新の贈り物</p>
        </div>
        
        <div className="catch-card glass-panel">
          <div className="catch-image-container">
            <img src="/happy_angler.png" alt="笑顔で魚を掲げる日本人アングラー" className="catch-image" />
          </div>
          <div className="catch-info">
            <div className="catch-meta">
              <span className="badge">BIG CATCH!</span>
              <span className="date">2026.03.14</span>
            </div>
            <h3 className="catch-title">自己記録更新！最高の仲間と釣り上げた大物</h3>
            <p className="catch-snippet" style={{ color: 'inherit', fontWeight: 'bold' }}>
              朝一のポイントで強烈なアタリ。仲間からの声援を受けながら、20分の格闘の末に上がってきたのは...！
            </p>
            <a href="/archive" className="read-more">
              釣果録をすべて見る <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Community Teaser */}
      <section className="community-teaser">
        <div className="teaser-content glass-panel">
          <MessageSquare size={48} className="teaser-icon" />
          <h2>釣り情報・アドバイス掲示板</h2>
          <p>現地の状況、おすすめの仕掛け、船酔い対策など、仲間と情報を交換しよう！<br/>写真付きであなたの釣果も自慢できます。</p>
          <a href="/community" className="btn btn-primary">
            掲示板へ行く
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;
