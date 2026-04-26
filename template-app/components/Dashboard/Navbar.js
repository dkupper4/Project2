// Sticky top navigation — wallet connect lives here, links to all 3 main pages
import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useStateContext } from '@/context/StateContext'
import { FiMenu, FiX, FiZap } from 'react-icons/fi'

const Navbar = () => {
  const { walletAddress, isConnecting, networkName, connectWallet, disconnectWallet, truncateAddress } = useStateContext()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (path) => router.pathname === path

  return (
    <Nav $scrolled={scrolled}>
      <NavInner>
        <LogoLink href="/">
          <ZapIcon />
          <LogoText>GameQuest</LogoText>
        </LogoLink>

        <NavLinks>
          <NavLink href="/" $active={isActive('/')}>Home</NavLink>
          <NavLink href="/bounties" $active={isActive('/bounties')}>Bounties</NavLink>
          <NavLink href="/profile" $active={isActive('/profile')}>Profile</NavLink>
        </NavLinks>

        <RightSection>
          {networkName && walletAddress && (
            <NetworkBadge>{networkName}</NetworkBadge>
          )}
          {walletAddress ? (
            <WalletButton onClick={disconnectWallet} $connected>
              <WalletDot />
              {truncateAddress(walletAddress)}
            </WalletButton>
          ) : (
            <ConnectButton onClick={connectWallet} disabled={isConnecting}>
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </ConnectButton>
          )}
          <HamburgerButton onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </HamburgerButton>
        </RightSection>
      </NavInner>

      {menuOpen && (
        <MobileMenu>
          <MobileLink href="/" onClick={() => setMenuOpen(false)} $active={isActive('/')}>Home</MobileLink>
          <MobileLink href="/bounties" onClick={() => setMenuOpen(false)} $active={isActive('/bounties')}>Bounties</MobileLink>
          <MobileLink href="/profile" onClick={() => setMenuOpen(false)} $active={isActive('/profile')}>Profile</MobileLink>
          <MobileDivider />
          {walletAddress ? (
            <MobileWalletButton onClick={() => { disconnectWallet(); setMenuOpen(false) }}>
              <WalletDot />
              {truncateAddress(walletAddress)} — Disconnect
            </MobileWalletButton>
          ) : (
            <MobileConnectButton onClick={() => { connectWallet(); setMenuOpen(false) }}>
              Connect Wallet
            </MobileConnectButton>
          )}
        </MobileMenu>
      )}
    </Nav>
  )
}

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  background: ${({ $scrolled }) => $scrolled ? 'rgba(10,10,10,0.95)' : 'rgba(10,10,10,0.8)'};
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ $scrolled }) => $scrolled ? '#2a2a2a' : 'transparent'};
  transition: all 0.3s ease;
`

const NavInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
`

const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
`

const ZapIcon = styled(FiZap)`
  color: #f59e0b;
  width: 22px;
  height: 22px;
  flex-shrink: 0;
`

const LogoText = styled.span`
  font-family: 'Orbitron', monospace;
  font-size: 1.2rem;
  font-weight: 700;
  color: #f0f0f0;
  letter-spacing: 0.08em;
`

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;

  @media (max-width: 768px) {
    display: none;
  }
`

const NavLink = styled(Link)`
  padding: 0.4rem 0.85rem;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ $active }) => $active ? '#f0f0f0' : '#a0a0a0'};
  background: ${({ $active }) => $active ? '#1f1f1f' : 'transparent'};
  transition: all 0.2s ease;

  &:hover {
    color: #f0f0f0;
    background: #1a1a1a;
  }
`

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
`

const NetworkBadge = styled.span`
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: #1a2e1a;
  color: #22c55e;
  border: 1px solid #22c55e33;
  letter-spacing: 0.05em;

  @media (max-width: 480px) {
    display: none;
  }
`

const ConnectButton = styled.button`
  padding: 0.45rem 1.1rem;
  border-radius: 8px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff;
  font-size: 0.85rem;
  font-weight: 600;
  border: none;
  transition: all 0.2s ease;
  letter-spacing: 0.02em;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 16px #22c55e44;
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media (max-width: 768px) {
    display: none;
  }
`

const WalletButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 1rem;
  border-radius: 8px;
  background: #1a1a1a;
  color: #f0f0f0;
  font-size: 0.85rem;
  font-weight: 500;
  border: 1px solid #2a2a2a;
  font-family: 'Inter', monospace;
  transition: all 0.2s ease;

  &:hover {
    border-color: #ef4444;
    color: #ef4444;
    background: #1f1010;
  }

  @media (max-width: 768px) {
    display: none;
  }
`

const WalletDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  flex-shrink: 0;
`

const HamburgerButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: #a0a0a0;
  padding: 0.25rem;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;

  &:hover { color: #f0f0f0; }

  @media (max-width: 768px) {
    display: flex;
  }
`

const MobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  padding: 1rem 1.5rem 1.25rem;
  border-top: 1px solid #1f1f1f;
  background: #0a0a0a;
  gap: 0.25rem;
`

const MobileLink = styled(Link)`
  padding: 0.65rem 0.75rem;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 500;
  color: ${({ $active }) => $active ? '#f0f0f0' : '#a0a0a0'};
  background: ${({ $active }) => $active ? '#1f1f1f' : 'transparent'};
  transition: all 0.2s;

  &:hover { color: #f0f0f0; background: #1a1a1a; }
`

const MobileDivider = styled.div`
  height: 1px;
  background: #1f1f1f;
  margin: 0.5rem 0;
`

const MobileConnectButton = styled.button`
  padding: 0.7rem 1rem;
  border-radius: 8px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  border: none;
  width: 100%;
`

const MobileWalletButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.7rem 1rem;
  border-radius: 8px;
  background: #1a1a1a;
  color: #a0a0a0;
  font-size: 0.875rem;
  border: 1px solid #2a2a2a;
  width: 100%;
`

export default Navbar
