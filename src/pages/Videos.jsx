import React, { useState } from 'react';
import { Video, Plus, Youtube } from 'lucide-react';

const Videos = () => {
  const [videos, setVideos] = useState([
    {
      id: 1,
      title: '平戸釣り紀行',
      description: '',
      youtubeId: 'fvURE3EMGtU'
    },
    {
      id: 2,
      title: '最近の釣果動画',
      description: '提供いただいたYouTube動画です',
      youtubeId: '3HPBipwQ4Qk'
    }
  ]);

  return (
    <div className="page-container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>動画ギャラリー</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>釣行のハイライトや、役立つ解説動画をまとめています。</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={18} /> 新しい動画を追加
        </button>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', border: '1px solid var(--color-primary)' }}>
        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)' }}>
          <Youtube size={20} /> YouTube動画を埋め込む
        </h3>
        
        <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
          <input 
            type="text" 
            placeholder="YouTubeのURLまたは動画ID" 
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit' }}
          />
          <input 
            type="text" 
            placeholder="動画のタイトル" 
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit' }}
          />
          <textarea 
            placeholder="動画の説明や見どころを記入してください" 
            style={{ width: '100%', height: '80px', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', resize: 'vertical', fontFamily: 'inherit' }}
          ></textarea>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Youtube size={18} /> 追加する
          </button>
        </div>
      </div>

      <div className="video-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '2.5rem' }}>
        {videos.map(video => (
          <div key={video.id} className="video-card glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div className="video-container" style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
              <iframe 
                src={`https://www.youtube.com/embed/${video.youtubeId}`} 
                title={video.title}
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
              ></iframe>
            </div>
            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--color-primary)' }}>{video.title}</h3>
              <p style={{ color: '#555', fontSize: '0.95rem', lineHeight: '1.5', flex: 1 }}>
                {video.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Videos;
