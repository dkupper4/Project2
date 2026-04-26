// Home page — landing page with hero, features, how-it-works, and CTA section
import Navbar from '@/components/Dashboard/Navbar'
import Hero from '@/components/LandingPage/Hero'
import Features from '@/components/LandingPage/Features'
import HowItWorks from '@/components/LandingPage/HowItWorks'
import Footer from '@/components/LandingPage/Footer'
import styled from 'styled-components'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <CTASection>
        <CTAInner>
          <CTATitle>Ready to Compete?</CTATitle>
          <CTASub>Browse open bounties or lock in a challenge of your own.</CTASub>
          <CTAButtons>
            <PrimaryBtn href="/bounties">
              View Bounties <FiArrowRight />
            </PrimaryBtn>
            <SecondaryBtn href="/profile">
              My Profile
            </SecondaryBtn>
          </CTAButtons>
        </CTAInner>
      </CTASection>
      <Footer />
    </>
  )
}

const CTASection = styled.section`
  padding: 5rem 1.5rem;
  background: radial-gradient(ellipse 60% 50% at 50% 100%, #0d2010, transparent), #0a0a0a;
`

const CTAInner = styled.div`
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`

const CTATitle = styled.h2`
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  color: #f0f0f0;
`

const CTASub = styled.p`
  color: #707070;
  font-size: 1rem;
  margin-bottom: 0.5rem;
`

const CTAButtons = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
`

const PrimaryBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.85rem 2rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  transition: all 0.25s ease;
  &:hover { transform: translateY(-2px); box-shadow: 0 8px 24px #22c55e44; }
`

const SecondaryBtn = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding: 0.85rem 2rem;
  border-radius: 10px;
  background: transparent;
  color: #a0a0a0;
  font-weight: 600;
  font-size: 1rem;
  border: 1px solid #2a2a2a;
  transition: all 0.25s ease;
  &:hover { border-color: #3a3a3a; color: #f0f0f0; }
`
