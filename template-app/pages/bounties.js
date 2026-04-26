// Bounty Board page — lists all bounties with filtering, and allows creating/submitting
import React, { useState, useEffect, useMemo, useCallback } from 'react'
import styled from 'styled-components'
import { useRouter } from 'next/router'
import Navbar from '@/components/Dashboard/Navbar'
import Footer from '@/components/LandingPage/Footer'
import BountyCard from '@/components/BountyBoard/BountyCard'
import BountyFilters from '@/components/BountyBoard/BountyFilters'
import CreateBountyModal from '@/components/BountyBoard/CreateBountyModal'
import SubmitProofModal from '@/components/BountyBoard/SubmitProofModal'
import { useStateContext } from '@/context/StateContext'
import { FiPlus, FiAlertCircle } from 'react-icons/fi'

// Mock bounty data — replaced by smart contract reads (getBounties) when backend is wired in
const MOCK_BOUNTIES = [
  {
    id: 1,
    title: 'Beat my 47-minute Hollow Knight speedrun',
    game: 'Hollow Knight',
    category: 'speedrun',
    description: 'Any% NMG category. Must record the full run with visible timer. Acceptable proof: YouTube/Twitch VOD with chat log as timestamp.',
    reward: '0.8',
    status: 'open',
    poster: '0xabc123def456abc123def456abc123def456abc1',
    submissions: 2,
    deadline: '2025-05-20',
    createdAt: '2025-04-15',
  },
  {
    id: 2,
    title: 'Complete all Dark Souls 3 achievements in one sitting',
    game: 'Dark Souls 3',
    category: 'achievement',
    description: 'All 43 achievements. No save scumming. Must stream the entire session live on Twitch. Proof: full stream VOD.',
    reward: '2.0',
    status: 'open',
    poster: '0xdef789012345def789012345def789012345def7',
    submissions: 0,
    deadline: '2025-06-01',
    createdAt: '2025-04-18',
  },
  {
    id: 3,
    title: 'First to Diamond rank in Valorant this season',
    game: 'Valorant',
    category: 'challenge',
    description: 'Must reach Diamond 1 from Gold 1 within 30 days. Proof: screenshot of rank screen with account name visible + match history.',
    reward: '0.5',
    status: 'in_review',
    poster: '0x111222333444111222333444111222333444111a',
    submissions: 3,
    deadline: '2025-05-15',
    createdAt: '2025-04-10',
  },
  {
    id: 4,
    title: 'Win a Rocket League 1v1 tournament bracket',
    game: 'Rocket League',
    category: 'tournament',
    description: 'Open bracket tournament hosted on Challonge. Must win all matches and submit bracket screenshot + VODs of final two rounds.',
    reward: '1.2',
    status: 'open',
    poster: '0x555666777888555666777888555666777888555b',
    submissions: 1,
    deadline: '2025-05-28',
    createdAt: '2025-04-20',
  },
  {
    id: 5,
    title: 'No-hit run of Sekiro first boss gauntlet',
    game: 'Sekiro',
    category: 'challenge',
    description: 'Take zero damage through the first 4 mandatory boss encounters. No pause tricks. Video proof with damage display visible.',
    reward: '0.3',
    status: 'completed',
    poster: '0x999aaabbbccc999aaabbbccc999aaabbbccc999c',
    submissions: 5,
    deadline: '2025-04-30',
    createdAt: '2025-04-01',
  },
  {
    id: 6,
    title: 'Sub-30 min Celeste Any% run',
    game: 'Celeste',
    category: 'speedrun',
    description: 'Standard Any% category. No TAS or mods. LiveSplit timer must be visible in the recording.',
    reward: '0.6',
    status: 'open',
    poster: '0xddd000eee111fff222ddd000eee111fff222ddd0',
    submissions: 0,
    deadline: '2025-06-10',
    createdAt: '2025-04-22',
  },
]

const DEFAULT_FILTERS = { search: '', status: 'all', sort: 'newest', category: 'all' }

export default function BountiesPage() {
  const router = useRouter()
  const { walletAddress, connectWallet } = useStateContext()

  const [bounties, setBounties] = useState(MOCK_BOUNTIES)
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [showCreate, setShowCreate] = useState(false)
  const [proofTarget, setProofTarget] = useState(null)
  const [approveTarget, setApproveTarget] = useState(null)
  const [notification, setNotification] = useState(null)

  // Open create modal immediately if ?create=true is in the URL
  useEffect(() => {
    if (router.query.create === 'true') setShowCreate(true)
  }, [router.query.create])

  const notify = useCallback((msg, type = 'success') => {
    setNotification({ msg, type })
    setTimeout(() => setNotification(null), 3500)
  }, [])

  const filteredBounties = useMemo(() => {
    let list = [...bounties]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      list = list.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.game.toLowerCase().includes(q) ||
          b.description.toLowerCase().includes(q)
      )
    }

    if (filters.status !== 'all') list = list.filter((b) => b.status === filters.status)
    if (filters.category !== 'all') list = list.filter((b) => b.category === filters.category)

    if (filters.sort === 'newest') list.sort((a, b) => b.id - a.id)
    if (filters.sort === 'highest') list.sort((a, b) => Number(b.reward) - Number(a.reward))
    if (filters.sort === 'most_submissions') list.sort((a, b) => b.submissions - a.submissions)

    return list
  }, [bounties, filters])

  const handleCreateBounty = useCallback((newBounty) => {
    setBounties((prev) => [newBounty, ...prev])
    notify('Bounty posted! ETH locked in contract.')
  }, [notify])

  const handleSubmitProof = useCallback((submission) => {
    setBounties((prev) =>
      prev.map((b) =>
        b.id === submission.bountyId
          ? { ...b, submissions: b.submissions + 1, status: 'in_review' }
          : b
      )
    )
    notify('Proof submitted and pinned to IPFS!')
  }, [notify])

  const handleApprove = useCallback((bounty) => {
    setBounties((prev) =>
      prev.map((b) => (b.id === bounty.id ? { ...b, status: 'completed' } : b))
    )
    setApproveTarget(null)
    notify('Winner approved! ETH released to their wallet.')
  }, [notify])

  const handleCancel = useCallback((bounty) => {
    setBounties((prev) =>
      prev.map((b) => (b.id === bounty.id ? { ...b, status: 'cancelled' } : b))
    )
    notify('Bounty cancelled. ETH refunded to your wallet.', 'info')
  }, [notify])

  return (
    <>
      <Navbar />
      <Page>
        <Container>
          <PageHeader>
            <div>
              <PageTitle>Bounty Board</PageTitle>
              <PageSub>Browse active challenges and claim your rewards on-chain</PageSub>
            </div>
            {walletAddress ? (
              <PostButton onClick={() => setShowCreate(true)}>
                <FiPlus size={16} /> Post Bounty
              </PostButton>
            ) : (
              <ConnectPrompt onClick={connectWallet}>
                <FiAlertCircle size={14} /> Connect Wallet to Post
              </ConnectPrompt>
            )}
          </PageHeader>

          <BountyFilters
            filters={filters}
            onChange={setFilters}
            totalCount={filteredBounties.length}
          />

          {filteredBounties.length > 0 ? (
            <BountyGrid>
              {filteredBounties.map((bounty) => (
                <BountyCard
                  key={bounty.id}
                  bounty={bounty}
                  onSubmitProof={setProofTarget}
                  onApprove={handleApprove}
                  onCancel={handleCancel}
                />
              ))}
            </BountyGrid>
          ) : (
            <EmptyState>
              <EmptyIcon>🎮</EmptyIcon>
              <EmptyTitle>No bounties found</EmptyTitle>
              <EmptyBody>Try adjusting your filters or post the first bounty in this category.</EmptyBody>
            </EmptyState>
          )}
        </Container>
      </Page>

      <Footer />

      {showCreate && (
        <CreateBountyModal
          onClose={() => setShowCreate(false)}
          onSubmit={handleCreateBounty}
        />
      )}

      {proofTarget && (
        <SubmitProofModal
          bounty={proofTarget}
          onClose={() => setProofTarget(null)}
          onSubmit={handleSubmitProof}
        />
      )}

      {notification && (
        <Toast $type={notification.type}>
          {notification.msg}
        </Toast>
      )}
    </>
  )
}

const Page = styled.main`
  min-height: calc(100vh - 64px);
  background: #0a0a0a;
  padding: 2.5rem 1.5rem 4rem;
`

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const PageHeader = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`

const PageTitle = styled.h1`
  font-size: clamp(1.5rem, 3vw, 2rem);
  color: #f0f0f0;
  margin-bottom: 0.25rem;
`

const PageSub = styled.p`
  font-size: 0.875rem;
  color: #606060;
  font-family: 'Inter', sans-serif;
`

const PostButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.65rem 1.4rem;
  border-radius: 9px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff;
  font-size: 0.9rem;
  font-weight: 700;
  border: none;
  transition: all 0.2s;
  &:hover { transform: translateY(-1px); box-shadow: 0 6px 18px #22c55e44; }
`

const ConnectPrompt = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.65rem 1.25rem;
  border-radius: 9px;
  background: transparent;
  color: #707070;
  font-size: 0.875rem;
  font-weight: 500;
  border: 1px solid #2a2a2a;
  transition: all 0.2s;
  &:hover { color: #f0f0f0; border-color: #3a3a3a; }
`

const BountyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;

  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 640px)  { grid-template-columns: 1fr; }
`

const EmptyState = styled.div`
  text-align: center;
  padding: 5rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
`

const EmptyIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 0.5rem;
`

const EmptyTitle = styled.h3`
  font-size: 1.1rem;
  color: #a0a0a0;
`

const EmptyBody = styled.p`
  font-size: 0.875rem;
  color: #505050;
  max-width: 340px;
`

const Toast = styled.div`
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  background: ${({ $type }) => $type === 'info' ? '#1a1f2e' : '#0d2010'};
  border: 1px solid ${({ $type }) => $type === 'info' ? '#3b82f644' : '#22c55e44'};
  color: ${({ $type }) => $type === 'info' ? '#60a5fa' : '#22c55e'};
  padding: 0.75rem 1.5rem;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 500;
  z-index: 300;
  white-space: nowrap;
  box-shadow: 0 8px 32px rgba(0,0,0,0.5);
`
