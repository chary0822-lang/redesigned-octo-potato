import React from 'react';
import { Camera } from 'lucide-react';

const CatchArchive = () => {
  const archives = [
    { id: 1, title: '深海からの贈り物、特大キンメ！', date: '2026.03.14', image: '/happy_angler.png', angler: 'SeaWolf' },
    { id: 2, title: '巨大キハダマグロとの闘い', date: '2026.03.10', image: '/yellowfin_tuna.png', angler: 'CaptainKen' },
    { id: 3, title: '大海原でのキャスティング', date: '2026.03.05', image: '/angler_casting.png', angler: 'Taro' },
    { id: 4, title: '最高の仲間と釣り上げた大物', date: '2026.02.28', image: '/japanese_angler_hiramasa.png', angler: 'FisherM' },
  ];

  return (
    <div className="page-container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'white' }}>
          <Camera size={32} /> 釣果録 (Catch Archive)
        </h1>
        <p style={{ color: 'var(--color-text-muted)' }}>みんなの記憶に残る一尾を記録するギャラリー</p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 250px), 1fr))', 
        gap: '2rem' 
      }}>
        {archives.map(item => (
          <div key={item.id} className="glass-panel" style={{ overflow: 'hidden', transition: 'transform 0.3s ease', cursor: 'pointer' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
            <div style={{ height: '200px', overflow: 'hidden', backgroundColor: 'rgba(2, 12, 27, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={item.image} alt={item.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'white', background: 'var(--color-primary)', padding: '0.2rem 0.5rem', borderRadius: '4px' }}>{item.date}</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', fontWeight: 'bold' }}>@{item.angler}</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CatchArchive;
