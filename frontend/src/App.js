// src/App.js
import React, { useState } from 'react';
import { Send, Loader2, Sparkles } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('gaming');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  // Form States
  const [gameName, setGameName] = useState('');
  const [keywords, setKeywords] = useState('');
  const [productName, setProductName] = useState('');
  const [dealPrice, setDealPrice] = useState('');
  const [affiliateLink, setAffiliateLink] = useState('');
  const [copied, setCopied] = useState(false);

  const handleGamingSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/generate-gaming-seo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gameName, keywords }),
      });
      const data = await res.json();
      console.log('data: ',data);
      setResult(data.data);
    } catch (err) {
      alert('Error connecting to backend!');
    }
    setLoading(false);
  };

  const handleTelegramSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/generate-telegram-deal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productName, dealPrice, affiliateLink }),
      });
      const data = await res.json();
      setResult(data.data);
    } catch (err) {
      alert('Error connecting to backend!');
    }
    setLoading(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // 2 સેકન્ડ પછી પાછું 'Copy' થઈ જશે
    } catch (err) {
      alert('Failed to copy text!');
    }
  };

  return (
    <div style={{ fontFamily: 'Segoe UI, sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        
        {/* Header */}
        <div style={{ background: 'linear-gradient(135deg, #2563eb, #1d4ed8)', padding: '30px', color: '#fff', textAlign: 'center' }}>
          <h1 style={{ margin: 0, fontSize: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <Sparkles /> CreatorFlow AI
          </h1>
          <p style={{ margin: '10px 0 0 0', opacity: 0.9 }}>The Ultimate Passion Tool for YouTubers & Affiliate Marketers</p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '2px solid #e5e7eb' }}>
          <button 
            onClick={() => { setActiveTab('gaming'); setResult(''); }}
            style={{ flex: 1, padding: '15px', border: 'none', background: activeTab === 'gaming' ? '#eff6ff' : '#fff', color: activeTab === 'gaming' ? '#2563eb' : '#4b5563', fontWeight: 'bold', borderBottom: activeTab === 'gaming' ? '3px solid #2563eb' : 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            🎥 YouTube Gaming SEO
          </button>
          <button 
            onClick={() => { setActiveTab('telegram'); setResult(''); }}
            style={{ flex: 1, padding: '15px', border: 'none', background: activeTab === 'telegram' ? '#eff6ff' : '#fff', color: activeTab === 'telegram' ? '#2563eb' : '#4b5563', fontWeight: 'bold', borderBottom: activeTab === 'telegram' ? '3px solid #2563eb' : 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <Send size={20} /> Telegram Loot Deals
          </button>
        </div>

        {/* Content Body */}
        <div style={{ padding: '30px' }}>
          {activeTab === 'gaming' ? (
            <form onSubmit={handleGamingSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Game Name:</label>
                <input type="text" value={gameName} onChange={(e) => setGameName(e.target.value)} placeholder="e.g., Warships Mobile 2, Dream Cricket 2025" required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Focus Keywords / Style:</label>
                <input type="text" value={keywords} onChange={(e) => setKeywords(e.target.value)} placeholder="e.g., epic win, pro strategy, high graphics" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
              </div>
              <button type="submit" disabled={loading} style={{ backgroundColor: '#2563eb', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }}>
  {loading ? (
    <>
      <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
      <span>Generating SEO Pack...</span>
    </>
  ) : (
    'Generate SEO Pack'
  )}
</button>
            </form>
          ) : (
            <form onSubmit={handleTelegramSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Product Name:</label>
                <input type="text" value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="e.g., Sony WH-1000XM4 Wireless Headphones" required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
              </div>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Loot Price (Deal Price):</label>
                <input type="text" value={dealPrice} onChange={(e) => setDealPrice(e.target.value)} placeholder="e.g., ₹9,999" required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '600' }}>Your Affiliate Link:</label>
                <input type="url" value={affiliateLink} onChange={(e) => setAffiliateLink(e.target.value)} placeholder="https://amzn.to/..." required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
              </div>
              <button type="submit" disabled={loading} style={{ backgroundColor: '#10b981', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', opacity: loading ? 0.7 : 1 }}>
  {loading ? (
    <>
      <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} />
      <span>Creating Loot Deal...</span>
    </>
  ) : (
    'Generate Telegram Post'
  )}
</button>
            </form>
          )}

          {/* Result Output */}
{result && (
  <div style={{ marginTop: '30px', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '20px' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e5e7eb', paddingBottom: '15px', marginBottom: '15px' }}>
      <h3 style={{ margin: 0, color: '#1f2937' }}>✨ Generated Content:</h3>
      <button 
        onClick={handleCopy}
        style={{
          backgroundColor: copied ? '#10b981' : '#4b5563',
          color: '#fff',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '6px',
          fontWeight: 'bold',
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          fontSize: '0.9rem',
          display: 'flex',
          alignItems: 'center',
          gap: '6px'
        }}
      >
        {copied ? '✓ Copied!' : '📋 Copy Content'}
      </button>
    </div>
    <pre style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontFamily: 'inherit', color: '#374151', lineHeight: '1.6', margin: 0 }}>{result}</pre>
  </div>
)}
        </div>
      </div>
    </div>
  );
}

export default App;