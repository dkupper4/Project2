// Bounty Board page — reads all bounties from the smart contract and handles all write operations
import React, { useState, useEffect, useMemo, useCallback } from 'react'
import styled from 'styled-components'
import { useRouter } from 'next/router'
import Navbar from '@/components/Dashboard/Navbar'
import Footer from '@/components/LandingPage/Footer'
import BountyCard from '@/components/BountyBoard/BountyCard'
import BountyFilters from '@/components/BountyBoard/BountyFilters'
import CreateBountyModal from '@/components/BountyBoard/CreateBountyModal'
import SubmitProofModal from '@/components/BountyBoard/SubmitProofModal'
import ApproveModal from '@/components/BountyBoard/ApproveModal'
import { useStateContext } from '@/context/StateContext'
import { getBounties, postBounty, submitProof, approveSubmission, cancelBounty } from '@/backend/contract'
import { FiPlus, FiAlertCircle, FiRefreshCw } from 'react-icons/fi'

const DEFAULT_FILTERS = { search: '', status: 'all', sort: 'newest', category: 'all' }

export default function BountiesPage() {
  const router = useRouter()
  const { walletAddress, connectWallet } = useStateContext()

  const [bounties, setBounties]     = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)
  const [filters, setFilters]       = useState(DEFAULT_FILTERS)
  const [showCreate, setShowCreate] = useState(false)
  const [proofTarget, setProofTarget]   = useState(null)
  const [approveTarget, setApproveTarget] = useState(null)
  const [notification, setNotification] = useState(null)

  // Open create modal immediately if ?create=true is in the URL
  useEffect(() => {
    if (router.query.create === 'true') setShowCreate(true)
  }, [router.query.create])

  // Load all bounties from the contract on mount
  const loadBounties = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getBounties()
      setBounties(data)
    } catch (err) {
      console.error('Failed to load bounties:', err)
      setError('Could not connect to the contract. Make sure your wallet is on BNB Testnet.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { loadBounties() }, [loadBounties])

  const notify = useCallback((msg, type = 'success') => {
    setNotification({ msg, type })
    setTimeout(() => setNotification(null), 4000)
  }, [])

  const filteredBounties = useMemo(() => {
    let list = [...bounties]
    if (filters.search) {
      const q = filters.search.toLowerCase()
      list = list.filter((b) =>
        b.title.toLowerCase().includes(q) ||
        b.game.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
      )
    }
    if (filters.status !== 'all')   list = list.filter((b) => b.status === filters.status)
    if (filters.category !== 'all') list = list.filter((b) => b.category === filters.category)
    if (filters.sort === 'newest')          list.sort((a, b) => b.id - a.id)
    if (filters.sort === 'highest')         list.sort((a, b) => Number(b.reward) - Number(a.reward))
    if (filters.sort === 'most_submissions') list.sort((a, b) => b.submissions - a.submissions)
    return list
  }, [bounties, filters])

  // Convert deadline date string "YYYY-MM-DD" to Unix timestamp for the contract
  const toTimestamp = (dateStr) => Math.floor(new Date(dateStr).getTime() / 1000)

  const handleCreateBounty = useCallback(async (form) => {
    try {
      await postBounty(
        form.game,
        form.category,
        form.title,
        form.description,
        form.reward,
        toTimestamp(form.deadline)
      )
      notify('Bounty posted! tBNB locked in contract.')
      await loadBounties()
    } catch (err) {
      if (err.code !== 4001) notify('Transaction failed: ' + (err.reason || err.message), 'error')
    }
  }, [loadBounties, notify])

  const handleSubmitProof = useCallback(async (submission) => {
    try {
      await submitProof(submission.bountyId, submission.proofLink, submission.proofType, submission.note)
      notify('Proof submitted and recorded on-chain!')
      await loadBounties()
    } catch (err) {
      if (err.code !== 4001) notify('Transaction failed: ' + (err.reason || err.message), 'error')
    }
  }, [loadBounties, notify])

  const handleApprove = useCallback(async (bountyId, winnerAddress) => {
    await approveSubmission(bountyId, winnerAddress)
    notify('Winner approved! tBNB released to their wallet.')
    await loadBounties()
  }, [loadBounties, notify])

  const handleCancel = useCallback(async (bounty) => {
    try {
      await cancelBounty(bounty.id)
      notify('Bounty cancelled. tBNB refunded to your wallet.', 'info')
      await loadBounties()
    } catch (err) {
      if (err.code !== 4001) notify('Transaction failed: ' + (err.reason || err.message), 'error')
    }
  }, [loadBounties, notify])

  return (
    <>
      <Navbar />
      <Page>
        <Container>
          <PageHeader>
            <div>
              <PageTitle>Bounty Board</PageTitle>
              <PageSub>Live challenges from the GameQuest smart contract</PageSub>
            </div>
            <HeaderActions>
              <RefreshButton onClick={loadBounties} disabled={loading} aria-label="Refresh">
                <FiRefreshCw size={15} className={loading ? 'spin' : ''} />
              </RefreshButton>
              {walletAddress ? (
                <PostButton onClick={() => setShowCreate(true)}>
                  <FiPlus size={16} /> Post Bounty
                </PostButton>
              ) : (
                <ConnectPrompt onClick={connectWallet}>
                  <FiAlertCircle size={14} /> Connect Wallet to Post
                </ConnectPrompt>
              )}
            </HeaderActions>
          </PageHeader>

          <BountyFilters
            filters={filters}
            onChange={setFilters}
            totalCount={filteredBounties.length}
          />

          {loading && (
            <StatusMessage>Loading bounties from contract...</StatusMessage>
          )}

          {error && !loading && (
            <ErrorBanner>
              <FiAlertCircle size={15} /> {error}
            </ErrorBanner>
          )}

          {!loading && !error && filteredBounties.length > 0 && (
            <BountyGrid>
              {filteredBounties.map((bounty) => (
                <BountyCard
                  key={bounty.id}
                  bounty={bounty}
                  onSubmitProof={setProofTarget}
                  onApprove={setApproveTarget}
                  onCancel={handleCancel}
                />
              ))}
            </BountyGrid>
          )}

          {!loading && !error && filteredBounties.length === 0 && (
            <EmptyState>
              <EmptyIcon>🎮</EmptyIcon>
              <EmptyTitle>No bounties found</EmptyTitle>
              <EmptyBody>
                {bounties.length === 0
                  ? 'No bounties have been posted yet. Be the first!'
                  : 'Try adjusting your filters.'}
              </EmptyBody>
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

      {approveTarget && (
        <ApproveModal
          bounty={approveTarget}
          onClose={() => setApproveTarget(null)}
          onApprove={handleApprove}
        />
      )}

      {notification && (
        <Toast $type={notification.type}>{notification.msg}</Toast>
      )}
    </>
  )
}

const Page = styled.main`
  min-height: calc(100vh - 64px); background: #0a0a0a; padding: 2.5rem 1.5rem 4rem;
`
const Container = styled.div`
  max-width: 1200px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.5rem;
`
const PageHeader = styled.div`
  display: flex; align-items: flex-end; justify-content: space-between; gap: 1rem; flex-wrap: wrap;
`
const PageTitle = styled.h1`font-size: clamp(1.5rem, 3vw, 2rem); color: #f0f0f0; margin-bottom: 0.25rem;`
const PageSub = styled.p`font-size: 0.875rem; color: #606060;`
const HeaderActions = styled.div`display: flex; align-items: center; gap: 0.75rem;`
const RefreshButton = styled.button`
  display: flex; align-items: center; justify-content: center;
  width: 38px; height: 38px; border-radius: 8px; background: #111;
  border: 1px solid #2a2a2a; color: #707070; transition: all 0.2s;
  &:hover:not(:disabled) { color: #f0f0f0; border-color: #3a3a3a; }
  &:disabled { opacity: 0.4; }
  .spin { animation: spin 1s linear infinite; }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
`
const PostButton = styled.button`
  display: inline-flex; align-items: center; gap: 0.4rem;
  padding: 0.65rem 1.4rem; border-radius: 9px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff; font-size: 0.9rem; font-weight: 700; border: none; transition: all 0.2s;
  &:hover { transform: translateY(-1px); box-shadow: 0 6px 18px #22c55e44; }
`
const ConnectPrompt = styled.button`
  display: inline-flex; align-items: center; gap: 0.4rem;
  padding: 0.65rem 1.25rem; border-radius: 9px; background: transparent;
  color: #707070; font-size: 0.875rem; font-weight: 500; border: 1px solid #2a2a2a; transition: all 0.2s;
  &:hover { color: #f0f0f0; border-color: #3a3a3a; }
`
const BountyGrid = styled.div`
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem;
  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 640px)  { grid-template-columns: 1fr; }
`
const StatusMessage = styled.p`
  text-align: center; padding: 4rem 1.5rem; color: #505050; font-size: 0.9rem;
`
const ErrorBanner = styled.div`
  display: flex; align-items: center; gap: 0.6rem;
  padding: 1rem 1.25rem; background: #1a0a0a; border: 1px solid #ef444433;
  border-radius: 10px; color: #ef4444; font-size: 0.875rem;
`
const EmptyState = styled.div`
  text-align: center; padding: 5rem 1.5rem;
  display: flex; flex-direction: column; align-items: center; gap: 0.75rem;
`
const EmptyIcon = styled.div`font-size: 3rem; margin-bottom: 0.5rem;`
const EmptyTitle = styled.h3`font-size: 1.1rem; color: #a0a0a0;`
const EmptyBody = styled.p`font-size: 0.875rem; color: #505050; max-width: 340px;`
const Toast = styled.div`
  position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%);
  background: ${({ $type }) => $type === 'error' ? '#1a0a0a' : $type === 'info' ? '#1a1f2e' : '#0d2010'};
  border: 1px solid ${({ $type }) => $type === 'error' ? '#ef444444' : $type === 'info' ? '#3b82f644' : '#22c55e44'};
  color: ${({ $type }) => $type === 'error' ? '#ef4444' : $type === 'info' ? '#60a5fa' : '#22c55e'};
  padding: 0.75rem 1.5rem; border-radius: 10px; font-size: 0.875rem; font-weight: 500;
  z-index: 300; white-space: nowrap; box-shadow: 0 8px 32px rgba(0,0,0,0.5);
`
