import React, { useState } from 'react';
import { Camera, Plus, Upload, Fish, X } from 'lucide-react';

const RigInfo = () => {
  const [rigs, setRigs] = useState([
    {
      id: 1,
      target: 'ヒラマサ (Yellowtail Kingfish)',
      title: '春のジギング必勝セッティング',
      description: 'PE3号にリーダー60lb。水深50m前後でシルバー系のロングジグ150gが効果的です。アシストフックは段差仕様。',
      imageUrl: '/marlin.png' // 仮の画像を使用
    },
    {
      id: 2,
      target: 'マダイ (Red Snapper)',
      title: '乗っ込みのタイラバセッティング',
      description: 'PE0.8号にリーダー4号。タングステンヘッド80gに、オレンジ系のネクタイが鉄板です。',
      imageUrl: '/happy_angler.png' // 仮の画像を使用
    }
  ]);

  const [newTarget, setNewTarget] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newRigImage, setNewRigImage] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewRigImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRigSubmit = () => {
    if (!newTarget.trim() || !newTitle.trim()) return;
    
    const newRig = {
      id: rigs.length + 1,
      target: newTarget,
      title: newTitle,
      description: newDescription,
      imageUrl: newRigImage
    };
    
    setRigs([newRig, ...rigs]);
    setNewTarget('');
    setNewTitle('');
    setNewDescription('');
    setNewRigImage(null);
  };

  return (
    <div className="page-container animate-fade-in" style={{ padding: '4rem 2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: 'white' }}>ターゲットの仕掛け情報</h1>
        <p style={{ color: 'var(--color-text-muted)' }}>狙う魚種に合わせた最適なタックルや仕掛けを共有・記録します。</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' }}>
        <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={18} /> 新しい仕掛けを追加
        </button>
      </div>

      {/* 投稿フォームのプレビュー */}
      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem', border: '1px solid var(--color-primary)' }}>
        <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)' }}>
          <Fish size={20} /> 仕掛け・タックル情報を投稿する
        </h3>
        
        <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.5rem' }}>
          <input 
            type="text" 
            placeholder="ターゲット（例：青物、マダイ）" 
            value={newTarget}
            onChange={(e) => setNewTarget(e.target.value)}
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', color: 'inherit' }}
          />
          <input 
            type="text" 
            placeholder="タイトル（例：冬のブリ用ジギングタックル）" 
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', fontFamily: 'inherit', color: 'inherit' }}
          />
          <textarea 
            placeholder="使用しているロッド、リール、ライン、ルアーなどの詳細を記載してください。" 
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            style={{ width: '100%', height: '100px', padding: '0.75rem', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', resize: 'vertical', fontFamily: 'inherit', color: 'inherit' }}
          ></textarea>
        </div>

        {newRigImage && (
          <div style={{ position: 'relative', display: 'inline-block', marginBottom: '1rem' }}>
            <img src={newRigImage} alt="Preview" style={{ maxWidth: '200px', maxHeight: '200px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', objectFit: 'contain', backgroundColor: 'rgba(0,0,0,0.1)' }} />
            <button 
              onClick={() => setNewRigImage(null)}
              style={{ position: 'absolute', top: '-10px', right: '-10px', background: 'red', color: 'white', borderRadius: '50%', padding: '0.2rem', border: 'none', cursor: 'pointer' }}
            >
              <X size={16} />
            </button>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem', cursor: 'pointer', color: 'inherit' }}>
            <Camera size={18} /> 仕掛けの写真をアップロード
            <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
          </label>
          <button className="btn btn-primary" onClick={handleRigSubmit} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Upload size={18} /> 保存する
          </button>
        </div>
      </div>

      <div className="rig-cards" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
        {rigs.map(rig => (
          <div key={rig.id} className="glass-panel" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {rig.imageUrl && (
              <img src={rig.imageUrl} alt={rig.title} style={{ width: '100%', height: '200px', objectFit: 'contain', backgroundColor: 'rgba(0,0,0,0.2)' }} />
            )}
            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <span style={{ color: 'var(--color-primary)', fontSize: '0.85rem', fontWeight: 'bold', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                TARGET: {rig.target}
              </span>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{rig.title}</h3>
              <p style={{ color: 'inherit', fontSize: '0.95rem', lineHeight: '1.5', flex: 1 }}>
                {rig.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RigInfo;
