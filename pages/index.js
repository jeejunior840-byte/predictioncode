import { useState } from 'react'

export default function Home() {
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [headsCount, setHeadsCount] = useState(0)
  const [tailsCount, setTailsCount] = useState(0)

  const flipCoin = () => {
    const outcome = Math.random() < 0.5 ? 'Heads' : 'Tails'
    setResult(outcome)
    setHistory(prev => [outcome, ...prev.slice(0, 19)])
    if (outcome === 'Heads') setHeadsCount(p => p + 1)
    else setTailsCount(p => p + 1)
  }

  const reset = () => {
    setResult(null)
    setHistory([])
    setHeadsCount(0)
    setTailsCount(0)
  }

  const total = headsCount + tailsCount
  const headsPercent = total ? ((headsCount / total) * 100).toFixed(1) : 50.0
  const tailsPercent = total ? ((tailsCount / total) * 100).toFixed(1) : 50.0

  return (
    <main style={{minHeight: '100vh', background: '#0f172a', color: 'white', fontFamily: 'sans-serif', padding: '2rem'}}>
      <div style={{maxWidth: '600px', margin: '0 auto', textAlign: 'center'}}>
        <h1 style={{fontSize: '2rem', color: '#60a5fa', marginBottom: '0.5rem'}}>🎲 PredictionCode — CoinFlip AI</h1>
        <p style={{color: '#94a3b8', marginBottom: '2rem'}}>Simulation & Statistical Analysis Platform</p>

        <div style={{background: '#1e293b', borderRadius: '16px', padding: '2rem', marginBottom: '1.5rem'}}>
          <div style={{fontSize: '5rem', margin: '1rem 0'}}>
            {result === 'Heads' ? '🪙' : result === 'Tails' ? '🔄' : '❓'}
          </div>
          <h2 style={{fontSize: '1.8rem', color: '#fbbf24', marginBottom: '1.5rem'}}>
            {result || 'Click to Flip'}
          </h2>
          
          <button onClick={flipCoin} style={{
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            color: 'white',
            border: 'none',
            padding: '0.9rem 2rem',
            fontSize: '1.1rem',
            borderRadius: '10px',
            cursor: 'pointer',
            margin: '0 0.5rem',
            fontWeight: 'bold'
          }}>🔄 Flip Coin</button>
          
          <button onClick={reset} style={{
            background: '#334155',
            color: 'white',
            border: 'none',
            padding: '0.9rem 2rem',
            fontSize: '1.1rem',
            borderRadius: '10px',
            cursor: 'pointer',
            margin: '0 0.5rem'
          }}>↺ Reset</button>
        </div>

        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem'}}>
          <div style={{background: '#1e293b', borderRadius: '12px', padding: '1rem'}}>
            <h3 style={{color: '#60a5fa'}}>Heads</h3>
            <p style={{fontSize: '1.5rem', fontWeight: 'bold'}}>{headsCount}</p>
            <p style={{color: '#94a3b8'}}>{headsPercent}%</p>
          </div>
          <div style={{background: '#1e293b', borderRadius: '12px', padding: '1rem'}}>
            <h3 style={{color: '#f87171'}}>Tails</h3>
            <p style={{fontSize: '1.5rem', fontWeight: 'bold'}}>{tailsCount}</p>
            <p style={{color: '#94a3b8'}}>{tailsPercent}%</p>
          </div>
        </div>

        <div style={{background: '#1e293b', borderRadius: '12px', padding: '1.2rem', textAlign: 'left'}}>
          <h3 style={{color: '#60a5fa', marginBottom: '0.5rem'}}>📊 Flip History</h3>
          <p style={{color: '#94a3b8', fontSize: '0.9rem'}}>
            {history.length === 0 ? 'No flips yet' : history.join(' • ')}
          </p>
          <p style={{fontSize: '0.8rem', color: '#64748b', marginTop: '0.8rem', fontStyle: 'italic'}}>
            ⚠️ Disclaimer: Coin flips are statistically independent. Past results do NOT predict future outcomes. For entertainment only.
          </p>
        </div>
      </div>
    </main>
  )
}
