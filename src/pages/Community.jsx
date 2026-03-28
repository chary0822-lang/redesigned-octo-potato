import React, { useState } from 'react';
import { Camera, Send, Upload, X } from 'lucide-react';

const Community = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: 'SeaWolf_99',
      date: '10分前',
      text: '今日の伊勢湾、南風が強いですが青物回ってます！ジグはシルバー系が良いですね。',
      image: null
    },
    {
      id: 2,
      name: 'BeginnerAngler',
      date: '2時間前',
      text: '週末初めて船に乗るんですけど、酔い止めのおすすめありますか？アネロンは買いました！',
      image: null
    }
  ]);

  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewPostImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePostSubmit = () => {
    if (!newPostText.trim() && !newPostImage) return;
    
    const newPost = {
      id: posts.length + 1,
      name: 'ゲストユーザー',
      date: 'たった今',
      text: newPostText,
      image: newPostImage
    };
    
    setPosts([newPost, ...posts]);
    setNewPostText('');
    setNewPostImage(null);
  };

  return (
    <div className="page-container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Community Board</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>みんなの釣り情報・アドバイス掲示板</p>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem' }}>
        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Camera size={20} color="var(--color-primary)" /> 新規投稿
        </h3>
        <textarea 
          placeholder="釣果の報告やアドバイス、質問などを書き込んでください..." 
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          style={{ width: '100%', height: '100px', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', marginBottom: '1rem', resize: 'vertical', fontFamily: 'inherit', color: 'inherit' }}
        ></textarea>
        
        {newPostImage && (
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1rem' }}>
            <img src={newPostImage} alt="Preview" style={{ maxWidth: '200px', maxHeight: '200px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)' }} />
            <button 
              onClick={() => setNewPostImage(null)}
              style={{ position: 'absolute', top: '-10px', right: '-10px', background: 'red', color: 'white', borderRadius: '50%', padding: '0.2rem', border: 'none', cursor: 'pointer' }}
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', cursor: 'pointer', color: 'inherit' }}>
            <Upload size={16} /> 写真を追加
            <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
          </label>
          <button className="btn btn-primary" onClick={handlePostSubmit} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Send size={16} /> 投稿する
          </button>
        </div>
      </div>

      <div className="posts-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <h3 style={{ marginBottom: '1rem', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '0.5rem' }}>最新の投稿</h3>
        {posts.map(post => (
          <div key={post.id} className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              <strong style={{ color: 'var(--color-primary)' }}>{post.name}</strong>
              <span>{post.date}</span>
            </div>
            {post.text && <p style={{ whiteSpace: 'pre-wrap', color: 'inherit', marginBottom: post.image ? '1rem' : '0' }}>{post.text}</p>}
            {post.image && <img src={post.image} alt="Post image" style={{ maxWidth: '100%', borderRadius: '8px', marginTop: '0.5rem' }} />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
