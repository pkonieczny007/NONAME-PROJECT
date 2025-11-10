'use client'

import { useState } from 'react'

export default function Home() {
  const [evmAddress, setEvmAddress] = useState('')
  const [solanaAddress, setSolanaAddress] = useState('')
  const [claimCode, setClaimCode] = useState('')
  const [status, setStatus] = useState('')

  const handleVerify = async () => {
    try {
      const response = await fetch('http://localhost:5050/api/verify_burn', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          evm_address: evmAddress,
          solana_pubkey: solanaAddress,
        }),
      })
      const data = await response.json()
      if (data.verified) {
        setClaimCode(data.claim_code)
        setStatus(`Verified! Burn amount: ${data.burn_amount}`)
      } else {
        setStatus('No burn found')
      }
    } catch (error) {
      setStatus('Error verifying burn')
    }
  }

  return (
    <div style={{
      padding: '20px',
      maxWidth: '800px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        marginBottom: '20px'
      }}>
        <h1 style={{
          color: '#2c3e50',
          textAlign: 'center',
          marginBottom: '10px',
          fontSize: '2.5em'
        }}>
          🔥 Burn & Claim System
        </h1>
        <p style={{
          textAlign: 'center',
          color: '#7f8c8d',
          fontSize: '1.2em',
          marginBottom: '30px'
        }}>
          Burn XEN on Optimism, claim rewards on X1
        </p>

        <div style={{
          backgroundColor: '#ecf0f1',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '20px',
          border: '2px solid #3498db'
        }}>
          <h2 style={{ color: '#2c3e50', marginBottom: '15px' }}>Step 1: Verify Burn</h2>
          <div style={{ marginBottom: '15px' }}>
            <label style={{
              display: 'block',
              marginBottom: '5px',
              color: '#34495e',
              fontWeight: 'bold'
            }}>
              EVM Address (Optimism)
            </label>
            <input
              type="text"
              placeholder="0x..."
              value={evmAddress}
              onChange={(e) => setEvmAddress(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #bdc3c7',
                borderRadius: '5px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          <div style={{ marginBottom: '15px' }}>
            <label style={{
              display: 'block',
              marginBottom: '5px',
              color: '#34495e',
              fontWeight: 'bold'
            }}>
              Solana Address (X1)
            </label>
            <input
              type="text"
              placeholder="ABC..."
              value={solanaAddress}
              onChange={(e) => setSolanaAddress(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                border: '2px solid #bdc3c7',
                borderRadius: '5px',
                fontSize: '16px',
                boxSizing: 'border-box'
              }}
            />
          </div>
          <button
            onClick={handleVerify}
            style={{
              backgroundColor: '#3498db',
              color: 'white',
              padding: '12px 30px',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              cursor: 'pointer',
              width: '100%',
              transition: 'background-color 0.3s'
            }}
            onMouseOver={(e) => (e.target as HTMLElement).style.backgroundColor = '#2980b9'}
            onMouseOut={(e) => (e.target as HTMLElement).style.backgroundColor = '#3498db'}
          >
            🔍 Verify Burn
          </button>
        </div>

        {claimCode && (
          <div style={{
            backgroundColor: '#d4edda',
            border: '2px solid #27ae60',
            padding: '20px',
            borderRadius: '8px',
            marginBottom: '20px'
          }}>
            <h2 style={{ color: '#27ae60', marginBottom: '15px' }}>✅ Step 2: Your Claim Code</h2>
            <div style={{
              backgroundColor: '#f8f9fa',
              border: '2px dashed #27ae60',
              padding: '15px',
              borderRadius: '5px',
              textAlign: 'center',
              marginBottom: '10px'
            }}>
              <code style={{
                fontSize: '20px',
                fontWeight: 'bold',
                color: '#27ae60',
                fontFamily: 'monospace'
              }}>
                {claimCode}
              </code>
            </div>
            <p style={{ color: '#27ae60', fontWeight: 'bold' }}>
              📋 Copy this code to claim on X1
            </p>
          </div>
        )}

        <div style={{
          backgroundColor: '#fff3cd',
          border: '2px solid #f39c12',
          padding: '20px',
          borderRadius: '8px',
          marginBottom: '20px'
        }}>
          <h2 style={{ color: '#e67e22', marginBottom: '15px' }}>Step 3: Claim on X1</h2>
          <p style={{ color: '#e67e22', marginBottom: '10px' }}>
            🔗 Connect your Solana wallet and claim rewards with the code above
          </p>
          <div style={{
            backgroundColor: '#f8f9fa',
            padding: '10px',
            borderRadius: '5px',
            fontStyle: 'italic',
            color: '#7f8c8d'
          }}>
            Wallet integration coming soon...
          </div>
        </div>

        <div style={{
          backgroundColor: status.includes('Error') ? '#f8d7da' : '#d1ecf1',
          border: `2px solid ${status.includes('Error') ? '#e74c3c' : '#17a2b8'}`,
          padding: '15px',
          borderRadius: '5px',
          textAlign: 'center'
        }}>
          <p style={{
            margin: 0,
            fontWeight: 'bold',
            color: status.includes('Error') ? '#e74c3c' : '#17a2b8'
          }}>
            {status || 'Ready to verify your burn...'}
          </p>
        </div>
      </div>

      <div style={{
        textAlign: 'center',
        color: '#7f8c8d',
        fontSize: '14px',
        marginTop: '20px'
      }}>
        <p>🔒 Secure cross-chain verification • ⏱️ Time-lock protection • 🎯 One-time codes</p>
      </div>
    </div>
  )
}
