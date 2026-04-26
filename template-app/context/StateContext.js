// Global state context — manages wallet connection and shared app state
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { ensureBNBTestchain } from '@/backend/contract'

const Context = createContext()

export const StateContext = ({ children }) => {
  const [walletAddress, setWalletAddress] = useState(null)
  const [isConnecting, setIsConnecting] = useState(false)
  const [networkName, setNetworkName] = useState(null)

  // On mount, check if wallet was previously connected this session
  useEffect(() => {
    if (typeof window === 'undefined') return
    const savedAddress = sessionStorage.getItem('gq_wallet')
    if (savedAddress) setWalletAddress(savedAddress)
  }, [])

  // Connect wallet — replaced with real ethers.js call when backend is wired in
  const connectWallet = useCallback(async () => {
    if (typeof window === 'undefined') return
    setIsConnecting(true)
    try {
      if (window.ethereum) {
        await ensureBNBTestchain()
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
        if (accounts.length > 0) {
          setWalletAddress(accounts[0])
          sessionStorage.setItem('gq_wallet', accounts[0])
          setNetworkName('BNB Testnet')
        }
      } else {
        // Dev fallback — simulate a wallet address for UI testing without MetaMask
        const mockAddress = '0xDev1234Mock5678AbcdEf9012MockAddress3456'
        setWalletAddress(mockAddress)
        sessionStorage.setItem('gq_wallet', mockAddress)
        setNetworkName('BNB Testnet')
      }
    } catch (err) {
      console.error('Wallet connection failed:', err)
    } finally {
      setIsConnecting(false)
    }
  }, [])

  const disconnectWallet = useCallback(() => {
    setWalletAddress(null)
    setNetworkName(null)
    sessionStorage.removeItem('gq_wallet')
  }, [])

  // Truncate address for display — e.g. 0x1234...5678
  const truncateAddress = useCallback((address) => {
    if (!address) return ''
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }, [])

  return (
    <Context.Provider
      value={{
        walletAddress,
        isConnecting,
        networkName,
        connectWallet,
        disconnectWallet,
        truncateAddress,
      }}
    >
      {children}
    </Context.Provider>
  )
}

export const useStateContext = () => useContext(Context)
