// Features section — 3 cards explaining the core value props of decentralization
import React from 'react'
import styled from 'styled-components'
import { FiLock, FiGlobe, FiAward } from 'react-icons/fi'

const FEATURES = [
  {
    icon: <FiLock size={28} />,
    title: 'Trustless Rewards',
    color: '#22c55e',
    description:
      'tBNB rewards are locked in a smart contract the moment a bounty is posted. No central party holds the funds — the contract enforces the rules automatically.',
  },
  {
    icon: <FiGlobe size={28} />,
    title: 'On-Chain Proof',
    color: '#f59e0b',
    description:
      'Challenge completions are submitted as IPFS-linked proof on the blockchain. Anyone can verify the record is authentic and has not been altered.',
  },
  {
    icon: <FiAward size={28} />,
    title: 'Community Challenges',
    color: '#8b5cf6',
    description:
      'Game creators, streamers, and competitive players can all post challenges. Build reputation through verified wins stored permanently on-chain.',
  },
]

const Features = () => (
  <Section>
    <Container>
      <SectionTag>Why GameQuest</SectionTag>
      <SectionTitle>Built for Fairness</SectionTitle>
      <SectionSub>
        Every rule enforced by code. Every payout visible to everyone.
      </SectionSub>
      <Grid>
        {FEATURES.map((f) => (
          <FeatureCard key={f.title} $color={f.color}>
            <IconWrap $color={f.color}>{f.icon}</IconWrap>
            <CardTitle>{f.title}</CardTitle>
            <CardBody>{f.description}</CardBody>
          </FeatureCard>
        ))}
      </Grid>
    </Container>
  </Section>
)

const Section = styled.section`
  padding: 5rem 1.5rem;
  background: #0a0a0a;
`

const Container = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;
`

const SectionTag = styled.p`
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #f59e0b;
  margin-bottom: 0.75rem;
`

const SectionTitle = styled.h2`
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  color: #f0f0f0;
  margin-bottom: 0.75rem;
`

const SectionSub = styled.p`
  color: #707070;
  font-size: 1rem;
  margin-bottom: 3rem;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const FeatureCard = styled.div`
  background: #111;
  border: 1px solid #1f1f1f;
  border-radius: 14px;
  padding: 2rem 1.5rem;
  text-align: left;
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: ${({ $color }) => $color + '44'};
    transform: translateY(-3px);
  }
`

const IconWrap = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: ${({ $color }) => $color + '15'};
  color: ${({ $color }) => $color};
  margin-bottom: 1.25rem;
`

const CardTitle = styled.h3`
  font-size: 1.1rem;
  color: #f0f0f0;
  margin-bottom: 0.75rem;
  letter-spacing: 0.03em;
`

const CardBody = styled.p`
  font-size: 0.9rem;
  color: #707070;
  line-height: 1.7;
`

export default Features
