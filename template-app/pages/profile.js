// Profile page — shows wallet stats, posted bounties, submissions, and wins
import React, { useState, useMemo } from 'react'
import styled from 'styled-components'
import Navbar from '@/components/Dashboard/Navbar'
import Footer from '@/components/LandingPage/Footer'
import ProfileHeader from '@/components/Profile/ProfileHeader'
import ProfileBountyList from '@/components/Profile/ProfileBountyList'
import { useStateContext } from '@/context/StateContext'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

// Mock data representing what will be fetched from the smart contract per wallet address
const MOCK_POSTED = [
  {
    id: 101,
    title: 'Sub-30 min Celeste Any% run',
    game: 'Celeste',
    category: 'speedrun',
    reward: '0.6',
    status: 'open',
    submissions: 0,
    deadline: '2025-06-10',
    createdAt: '2025-04-22',
  },
  {
    id: 102,
    title: 'First to Diamond rank in Valorant',
    game: 'Valorant',
    category: 'challenge',
    reward: '0.5',
    status: 'in_review',
    submissions: 3,
    deadline: '2025-05-15',
    createdAt: '2025-04-10',
  },
]

const MOCK_SUBMISSIONS = [
  {
    id: 201,
    title: 'Beat my 47-minute Hollow Knight speedrun',
    game: 'Hollow Knight',
    category: 'speedrun',
    reward: '0.8',
    status: 'in_review',
    submissions: 2,
    deadline: '2025-05-20',
    createdAt: '2025-04-19',
  },
]

const MOCK_WON = [
  {
    id: 301,
    title: 'No-hit run of Sekiro first boss gauntlet',
    game: 'Sekiro',
    category: 'challenge',
    reward: '0.3',
    status: 'completed',
    submissions: 5,
    deadline: '2025-04-30',
    createdAt: '2025-04-01',
  },
]

export default function ProfilePage() {
  const { walletAddress, connectWallet, isConnecting } = useStateContext()

  // Compute profile stats from mock data — will derive from contract reads later
  const stats = useMemo(() => ({
    posted:      MOCK_POSTED.length,
    submissions: MOCK_SUBMISSIONS.length,
    won:         MOCK_WON.length,
    totalEarned: MOCK_WON.reduce((sum, b) => sum + Number(b.reward), 0).toFixed(2),
  }), [])

  if (!walletAddress) {
    return (
      <>
        <Navbar />
        <Page>
          <NotConnected>
            <NCIcon>🔒</NCIcon>
            <NCTitle>Wallet Not Connected</NCTitle>
            <NCBody>Connect your wallet to view your bounty history, submissions, and earnings.</NCBody>
            <ConnectBtn onClick={connectWallet} disabled={isConnecting}>
              {isConnecting ? 'Connecting...' : 'Connect Wallet'}
            </ConnectBtn>
            <BrowseLink href="/bounties">
              Browse Bounties Without Connecting <FiArrowRight size={14} />
            </BrowseLink>
          </NotConnected>
        </Page>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <Page>
        <Container>
          <SectionLabel>My Profile</SectionLabel>
          <ProfileHeader stats={stats} />
          <ProfileBountyList
            bounties={MOCK_POSTED}
            submissions={MOCK_SUBMISSIONS}
            wonBounties={MOCK_WON}
          />
        </Container>
      </Page>
      <Footer />
    </>
  )
}

const Page = styled.main`
  min-height: calc(100vh - 64px);
  background: #0a0a0a;
  padding: 2.5rem 1.5rem 4rem;
`

const Container = styled.div`
  max-width: 900px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const SectionLabel = styled.h1`
  font-size: clamp(1.4rem, 3vw, 1.9rem);
  color: #f0f0f0;
`

const NotConnected = styled.div`
  max-width: 480px;
  margin: 6rem auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`

const NCIcon = styled.div`
  font-size: 3.5rem;
  margin-bottom: 0.5rem;
`

const NCTitle = styled.h2`
  font-size: 1.5rem;
  color: #f0f0f0;
`

const NCBody = styled.p`
  font-size: 0.9rem;
  color: #606060;
  line-height: 1.65;
  max-width: 360px;
`

const ConnectBtn = styled.button`
  margin-top: 0.5rem;
  padding: 0.75rem 2rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff;
  font-size: 1rem;
  font-weight: 700;
  border: none;
  transition: all 0.25s;
  &:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 24px #22c55e44; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`

const BrowseLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  color: #505050;
  transition: color 0.2s;
  &:hover { color: #a0a0a0; }
`
