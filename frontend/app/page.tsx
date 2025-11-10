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
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Burn & Claim System</h1>
      <p>Burn XEN on Optimism, claim rewards on X1</p>

      <div style={{ marginBottom: '20px' }}>
        <h2>Step 1: Verify Burn</h2>
        <input
          type="text"
          placeholder="EVM Address (Optimism)"
          value={evmAddress}
          onChange={(e) => setEvmAddress(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
        <input
          type="text"
          placeholder="Solana Address (X1)"
          value={solanaAddress}
          onChange={(e) => setSolanaAddress(e.target.value)}
          style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
        />
        <button onClick={handleVerify} style={{ padding: '10px 20px' }}>
          Verify Burn
        </button>
      </div>

      {claimCode && (
        <div style={{ marginBottom: '20px' }}>
          <h2>Step 2: Your Claim Code</h2>
          <code style={{ fontSize: '18px', background: '#f0f0f0', padding: '10px' }}>
            {claimCode}
          </code>
          <p>Use this code to claim on X1</p>
        </div>
      )}

      <div style={{ marginBottom: '20px' }}>
        <h2>Step 3: Claim on X1</h2>
        <p>Connect Solana wallet and claim with the code above</p>
        {/* TODO: Add wallet connection and claim functionality */}
      </div>

      <div>
        <p>Status: {status}</p>
      </div>
    </div>
  )
}
