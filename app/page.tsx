"use client"
import { useEffect, useState } from 'react';

export default function JupiterDEX() {
  const [targetMint, setTargetMint] = useState('EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'); // 初期はUSDC
  const [inputValue, setInputValue] = useState('');

  // Jupiterを初期化・更新する関数
  const launchJupiter = (mint: string) => {
    try {
      if (typeof window !== 'undefined' && (window as any).Jupiter) {
        (window as any).Jupiter.init({
          displayMode: 'integrated',
          integratedTargetId: 'integrated-terminal',
          endpoint: "https://mainnet.helius-rpc.com/?api-key=62155c3d-d68c-4ab7-9696-4f266bebd0a3",
          strictTokenList: false, // 未知のミントアドレスを許容するために重要
          formProps: {
            initialInputMint: 'So11111111111111111111111111111111111111112', // SOL固定
            initialOutputMint: mint, // 入力されたアドレスを反映
          },
        }).catch((error: any) => {
          console.error('Jupiter init error:', error);
        });
      } else {
        console.warn('Jupiter SDK not loaded yet');
      }
    } catch (error) {
      console.error('Failed to launch Jupiter:', error);
    }
  };

  useEffect(() => {
    // 初回ロード
    const timer = setTimeout(() => launchJupiter(targetMint), 1000);
    return () => clearTimeout(timer);
  }, []);

  // エンターキーを押した時の処理
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && inputValue) {
      setTargetMint(inputValue);
      launchJupiter(inputValue); // 新しいミントで再起動
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: '#0a0b0e', minHeight: '100vh', color: 'white', padding: '20px' }}>
      
      <div style={{ width: '100%', maxWidth: '480px', marginBottom: '20px' }}>
        <label style={{ fontSize: '12px', color: '#94a3b8' }}>トークンのミントアドレスを入力してEnter</label>
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter Mint Address (e.g. Es9v...)"
          style={{
            width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #1e293b',
            backgroundColor: '#131722', color: 'white', marginTop: '5px'
          }}
        />
      </div>

      <div id="integrated-terminal" style={{ width: '100%', maxWidth: '480px', minHeight: '600px', borderRadius: '24px', border: '1px solid #1e293b', overflow: 'hidden' }} />
    </div>
  );
}