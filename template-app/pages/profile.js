// Profile page — reads on-chain data to show the connected wallet's bounty activity
import React, { useState, useEffect, useMemo } from 'react'
import styled from 'styled-components'
import Navbar from '@/components/Dashboard/Navbar'
import Footer from '@/components/LandingPage/Footer'
import ProfileHeader from '@/components/Profile/ProfileHeader'
import ProfileBountyList from '@/components/Profile/ProfileBountyList'
import { useStateContext } from '@/context/StateContext'
import { getBounties, getSubmissions } from '@/backend/contract'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

export default function ProfilePage() {
  const { walletAddress, connectWallet, isConnecting } = useStateContext()

  const [allBounties, setAllBounties] = useState([])
  const [wonBounties, setWonBounties] = useState([])
  const [submittedTo, setSubmittedTo] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!walletAddress) return

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const bounties = await getBounties()
        setAllBounties(bounties)

        // Find bounties this wallet submitted proof to by checking each bounty's submissions
        const submittedBounties = []
        const wonList = []

        await Promise.all(
          bounties.map(async (bounty) => {
            if (bounty.submissions === 0) return
            const subs = await getSubmissions(bounty.id)
            const mySubmission = subs.find(
              (s) => s.submitter.toLowerCase() === walletAddress.toLowerCase()
            )
            if (mySubmission) {
              submittedBounties.push(bounty)
              // A won bounty is completed and this wallet has a submission on it
              if (bounty.status === 'completed') wonList.push(bounty)
            }
          })
        )

        setSubmittedTo(submittedBounties)
        setWonBounties(wonList)
      } catch (err) {
        console.error('Failed to load profile data:', err)
        setError('Could not load data from contract.')
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [walletAddress])

  // Filter bounties posted by the connected wallet
  const postedBounties = useMemo(
    () => allBounties.filter((b) => b.poster?.toLowerCase() === walletAddress?.toLowerCase()),
    [allBounties, walletAddress]
  )

  // Compute stats from on-chain data
  const stats = useMemo(() => ({
    posted:      postedBounties.length,
    submissions: submittedTo.length,
    won:         wonBounties.length,
    totalEarned: wonBounties.reduce((sum, b) => sum + Number(b.reward), 0).toFixed(3),
  }), [postedBounties, submittedTo, wonBounties])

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

          {loading ? (
            <StatusMsg>Loading your on-chain activity...</StatusMsg>
          ) : error ? (
            <ErrorMsg>{error}</ErrorMsg>
          ) : (
            <>
              <ProfileHeader stats={stats} />
              <ProfileBountyList
                bounties={postedBounties}
                submissions={submittedTo}
                wonBounties={wonBounties}
              />
            </>
          )}
        </Container>
      </Page>
      <Footer />
    </>
  )
}

const Page = styled.main`
  min-height: calc(100vh - 64px); background: #0a0a0a; padding: 2.5rem 1.5rem 4rem;
`
const Container = styled.div`
  max-width: 900px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.5rem;
`
const SectionLabel = styled.h1`font-size: clamp(1.4rem, 3vw, 1.9rem); color: #f0f0f0;`
const StatusMsg = styled.p`
  text-align: center; padding: 4rem; color: #505050; font-size: 0.9rem;
`
const ErrorMsg = styled.p`
  text-align: center; padding: 2rem; color: #ef4444; font-size: 0.875rem;
  background: #1a0a0a; border-radius: 10px; border: 1px solid #ef444433;
`
const NotConnected = styled.div`
  max-width: 480px; margin: 6rem auto; text-align: center;
  display: flex; flex-direction: column; align-items: center; gap: 1rem;
`
const NCIcon = styled.div`font-size: 3.5rem; margin-bottom: 0.5rem;`
const NCTitle = styled.h2`font-size: 1.5rem; color: #f0f0f0;`
const NCBody = styled.p`font-size: 0.9rem; color: #606060; line-height: 1.65; max-width: 360px;`
const ConnectBtn = styled.button`
  margin-top: 0.5rem; padding: 0.75rem 2rem; border-radius: 10px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff; font-size: 1rem; font-weight: 700; border: none; transition: all 0.25s;
  &:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 24px #22c55e44; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`
const BrowseLink = styled(Link)`
  display: inline-flex; align-items: center; gap: 0.3rem;
  font-size: 0.85rem; color: #505050; transition: color 0.2s;
  &:hover { color: #a0a0a0; }
`
