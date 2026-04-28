// Profile header — shows wallet address, on-chain stats, and copy address button
import React, { useState, useCallback } from 'react'
import styled from 'styled-components'
import { FiCopy, FiCheck, FiExternalLink } from 'react-icons/fi'
import { useStateContext } from '@/context/StateContext'

const ProfileHeader = ({ stats }) => {
  const { walletAddress, truncateAddress, networkName } = useStateContext()
  const [copied, setCopied] = useState(false)

  const copyAddress = useCallback(async () => {
    if (!walletAddress) return
    await navigator.clipboard.writeText(walletAddress)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }, [walletAddress])

  return (
    <HeaderWrap>
      <AvatarSection>
        <Avatar>
          {walletAddress ? walletAddress.slice(2, 4).toUpperCase() : '??'}
        </Avatar>
        <AddressCol>
          <AddressRow>
            <Address>{truncateAddress(walletAddress) || 'Not Connected'}</Address>
            {walletAddress && (
              <>
                <CopyBtn onClick={copyAddress} aria-label="Copy address">
                  {copied ? <FiCheck size={13} color="#22c55e" /> : <FiCopy size={13} />}
                </CopyBtn>
                <ExternalLink
                  href={`https://sepolia.etherscan.io/address/${walletAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View on Etherscan"
                >
                  <FiExternalLink size={13} />
                </ExternalLink>
              </>
            )}
          </AddressRow>
          {networkName && <NetworkLabel>{networkName}</NetworkLabel>}
        </AddressCol>
      </AvatarSection>

      <StatsGrid>
        <StatCard>
          <StatVal $color="#f59e0b">{stats.posted}</StatVal>
          <StatName>Bounties Posted</StatName>
        </StatCard>
        <StatCard>
          <StatVal $color="#22c55e">{stats.won}</StatVal>
          <StatName>Bounties Won</StatName>
        </StatCard>
        <StatCard>
          <StatVal $color="#8b5cf6">{stats.submissions}</StatVal>
          <StatName>Submissions</StatName>
        </StatCard>
        <StatCard>
          <StatVal $color="#f59e0b">{stats.totalEarned} <EthLabel>tBNB</EthLabel></StatVal>
          <StatName>Total Earned</StatName>
        </StatCard>
      </StatsGrid>
    </HeaderWrap>
  )
}

const HeaderWrap = styled.div`
  background: #111;
  border: 1px solid #1f1f1f;
  border-radius: 16px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`

const AvatarSection = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`

const Avatar = styled.div`
  width: 58px;
  height: 58px;
  border-radius: 14px;
  background: linear-gradient(135deg, #1a2e1a, #0d1a0d);
  border: 1px solid #22c55e33;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Orbitron', monospace;
  font-size: 1.1rem;
  font-weight: 700;
  color: #22c55e;
  flex-shrink: 0;
`

const AddressCol = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`

const AddressRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const Address = styled.span`
  font-family: 'Inter', monospace;
  font-size: 1.05rem;
  font-weight: 600;
  color: #f0f0f0;
  letter-spacing: 0.03em;
`

const CopyBtn = styled.button`
  background: none;
  border: none;
  color: #505050;
  display: flex;
  align-items: center;
  padding: 0.2rem;
  border-radius: 4px;
  transition: color 0.2s;
  &:hover { color: #a0a0a0; }
`

const ExternalLink = styled.a`
  color: #505050;
  display: flex;
  align-items: center;
  padding: 0.2rem;
  transition: color 0.2s;
  &:hover { color: #a0a0a0; }
`

const NetworkLabel = styled.span`
  font-size: 0.72rem;
  font-weight: 600;
  color: #22c55e;
  background: #0d2010;
  border: 1px solid #22c55e33;
  padding: 0.15rem 0.55rem;
  border-radius: 999px;
  display: inline-block;
  letter-spacing: 0.06em;
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: #1a1a1a;
  border-radius: 10px;
  overflow: hidden;

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

const StatCard = styled.div`
  background: #0d0d0d;
  padding: 1.25rem 1rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
`

const StatVal = styled.div`
  font-family: 'Orbitron', monospace;
  font-size: 1.6rem;
  font-weight: 700;
  color: ${({ $color }) => $color};
  line-height: 1;
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
`

const EthLabel = styled.span`
  font-size: 0.85rem;
  color: #907030;
`

const StatName = styled.div`
  font-size: 0.68rem;
  color: #505050;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`

export default ProfileHeader
