// How It Works section — 4-step flow showing the bounty lifecycle
import React from 'react'
import styled from 'styled-components'
import { FiPlusCircle, FiUploadCloud, FiCheckCircle, FiDollarSign } from 'react-icons/fi'

const STEPS = [
  {
    number: '01',
    icon: <FiPlusCircle size={22} />,
    title: 'Post a Bounty',
    body: 'Describe your challenge, set the tBNB reward, and lock it in the smart contract. Funds are held until a winner is approved.',
  },
  {
    number: '02',
    icon: <FiUploadCloud size={22} />,
    title: 'Submit Proof',
    body: 'Players complete the challenge and upload proof — screenshots, video links, or replays — pinned to IPFS for permanent storage.',
  },
  {
    number: '03',
    icon: <FiCheckCircle size={22} />,
    title: 'Approve Winner',
    body: 'The bounty poster reviews submissions and calls the smart contract to approve the winner, releasing funds automatically.',
  },
  {
    number: '04',
    icon: <FiDollarSign size={22} />,
    title: 'Collect Rewards',
    body: "tBNB is transferred directly to the winner's wallet — no platform fees, no delays, no trusted third party.",
  },
]

const HowItWorks = () => (
  <Section>
    <Container>
      <SectionTag>How It Works</SectionTag>
      <SectionTitle>Four Steps to Glory</SectionTitle>
      <Steps>
        {STEPS.map((step, i) => (
          <React.Fragment key={step.number}>
            <StepCard>
              <StepNumber>{step.number}</StepNumber>
              <StepIconWrap>{step.icon}</StepIconWrap>
              <StepTitle>{step.title}</StepTitle>
              <StepBody>{step.body}</StepBody>
            </StepCard>
            {i < STEPS.length - 1 && <Connector />}
          </React.Fragment>
        ))}
      </Steps>
    </Container>
  </Section>
)

const Section = styled.section`
  padding: 5rem 1.5rem;
  background: #0d0d0d;
  border-top: 1px solid #1a1a1a;
  border-bottom: 1px solid #1a1a1a;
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
  color: #22c55e;
  margin-bottom: 0.75rem;
`

const SectionTitle = styled.h2`
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  color: #f0f0f0;
  margin-bottom: 3rem;
`

const Steps = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 0;

  @media (max-width: 900px) {
    flex-direction: column;
    align-items: center;
    gap: 1.5rem;
  }
`

const StepCard = styled.div`
  flex: 1;
  max-width: 220px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.6rem;
  padding: 0 1rem;
`

const Connector = styled.div`
  flex: 0 0 40px;
  height: 1px;
  background: linear-gradient(90deg, #22c55e44, #22c55e22, #22c55e44);
  margin-top: 2.5rem;

  @media (max-width: 900px) {
    display: none;
  }
`

const StepNumber = styled.div`
  font-family: 'Orbitron', monospace;
  font-size: 0.7rem;
  font-weight: 700;
  color: #22c55e;
  letter-spacing: 0.1em;
  margin-bottom: 0.25rem;
`

const StepIconWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #111;
  border: 1px solid #2a2a2a;
  color: #f59e0b;
  margin-bottom: 0.5rem;
`

const StepTitle = styled.h3`
  font-size: 1rem;
  color: #f0f0f0;
  letter-spacing: 0.03em;
`

const StepBody = styled.p`
  font-size: 0.82rem;
  color: #707070;
  line-height: 1.65;
`

export default HowItWorks
