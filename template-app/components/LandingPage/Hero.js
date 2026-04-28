// Hero section — main CTA with live stats pulled from the smart contract
import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import Link from 'next/link'
import { useStateContext } from '@/context/StateContext'
import { getBounties } from '@/backend/contract'
import { FiArrowRight, FiShield, FiTrendingUp, FiUsers } from 'react-icons/fi'

const Hero = () => {
  const { walletAddress, connectWallet } = useStateContext()
  const [stats, setStats] = useState(null)

  useEffect(() => {
    getBounties()
      .then((bounties) => {
        const active    = bounties.filter((b) => b.status === 'open' || b.status === 'in_review').length
        const completed = bounties.filter((b) => b.status === 'completed').length
        const locked    = bounties
          .filter((b) => b.status === 'open' || b.status === 'in_review')
          .reduce((sum, b) => sum + Number(b.reward), 0)
          .toFixed(3)
        const players   = new Set(bounties.map((b) => b.poster)).size

        setStats([
          { label: 'Active Bounties', value: String(active),   icon: <FiTrendingUp /> },
          { label: 'tBNB Locked',     value: locked, unit: 'tBNB', icon: <FiShield /> },
          { label: 'Players',         value: String(players),  icon: <FiUsers /> },
          { label: 'Completed',       value: String(completed), icon: <FiTrendingUp /> },
        ])
      })
      .catch(() => {}) // silently fail — stats are non-critical
  }, [])

  return (
    <Section>
      <GridOverlay />
      <Container>
        <TagLine>Powered by Ethereum &amp; IPFS</TagLine>
        <Headline>
          POST BOUNTIES.<br />
          <GreenText>PROVE SKILL.</GreenText><br />
          EARN tBNB.
        </Headline>
        <SubHeadline>
          The tamper-proof gaming challenge platform. Lock rewards in a smart contract,
          submit on-chain proof, and claim your earnings — no middlemen, no trust required.
        </SubHeadline>

        <CTARow>
          <PrimaryButton href="/bounties">
            Explore Bounties <FiArrowRight />
          </PrimaryButton>
          {walletAddress ? (
            <SecondaryButton href="/bounties?create=true">
              Post a Bounty
            </SecondaryButton>
          ) : (
            <SecondaryButton as="button" onClick={connectWallet}>
              Connect &amp; Post
            </SecondaryButton>
          )}
        </CTARow>

        <StatsBar>
          {(stats ?? []).map((s) => (
            <StatItem key={s.label}>
              <StatIcon>{s.icon}</StatIcon>
              <StatValue>
                {s.value}<StatUnit>{s.unit}</StatUnit>
              </StatValue>
              <StatLabel>{s.label}</StatLabel>
            </StatItem>
          ))}
        </StatsBar>
      </Container>
    </Section>
  )
}

const Section = styled.section`
  position: relative;
  min-height: 90vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: radial-gradient(ellipse 80% 50% at 50% -20%, #0d2010, transparent),
              #0a0a0a;
`

const GridOverlay = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(34,197,94,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(34,197,94,0.04) 1px, transparent 1px);
  background-size: 60px 60px;
  pointer-events: none;
`

const Container = styled.div`
  max-width: 860px;
  margin: 0 auto;
  padding: 6rem 1.5rem 4rem;
  text-align: center;
  position: relative;
`

const TagLine = styled.p`
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #22c55e;
  background: #0d2010;
  border: 1px solid #22c55e33;
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  margin-bottom: 2rem;
`

const Headline = styled.h1`
  font-size: clamp(2.2rem, 6vw, 4.5rem);
  font-weight: 900;
  line-height: 1.05;
  letter-spacing: 0.04em;
  color: #f0f0f0;
  margin-bottom: 1.5rem;
`

const GreenText = styled.span`
  color: #22c55e;
`

const SubHeadline = styled.p`
  font-size: clamp(1rem, 2vw, 1.2rem);
  color: #909090;
  max-width: 600px;
  margin: 0 auto 2.5rem;
  line-height: 1.7;
  font-weight: 400;
`

const CTARow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 4rem;
`

const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  border: none;
  transition: all 0.25s ease;
  letter-spacing: 0.02em;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px #22c55e44;
  }
`

const SecondaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  border-radius: 10px;
  background: transparent;
  color: #f0f0f0;
  font-weight: 600;
  font-size: 1rem;
  border: 1px solid #3a3a3a;
  cursor: pointer;
  transition: all 0.25s ease;
  font-family: 'Inter', sans-serif;

  &:hover {
    border-color: #22c55e;
    color: #22c55e;
    background: #0d2010;
  }
`

const StatsBar = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1px;
  background: #1f1f1f;
  border: 1px solid #1f1f1f;
  border-radius: 14px;
  overflow: hidden;

  @media (max-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
`

const StatItem = styled.div`
  background: #111;
  padding: 1.5rem 1rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
`

const StatIcon = styled.div`
  color: #22c55e;
  font-size: 1.1rem;
  margin-bottom: 0.2rem;
`

const StatValue = styled.div`
  font-family: 'Orbitron', monospace;
  font-size: 1.5rem;
  font-weight: 700;
  color: #f59e0b;
  line-height: 1;
`

const StatUnit = styled.span`
  font-size: 0.85rem;
  font-weight: 500;
  margin-left: 0.2rem;
  color: #a0a0a0;
`

const StatLabel = styled.div`
  font-size: 0.7rem;
  color: #606060;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`

export default Hero
