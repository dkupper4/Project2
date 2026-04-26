// Site footer — links, tagline, and contract transparency note
import React from 'react'
import styled from 'styled-components'
import Link from 'next/link'
import { FiZap, FiGithub, FiTwitter } from 'react-icons/fi'

const Footer = () => (
  <FooterSection>
    <FooterInner>
      <LeftCol>
        <LogoRow>
          <FiZap color="#f59e0b" size={18} />
          <LogoText>GameQuest</LogoText>
        </LogoRow>
        <Tagline>Decentralized gaming bounties.<br />No trust required.</Tagline>
      </LeftCol>

      <LinksGrid>
        <LinkGroup>
          <GroupTitle>Navigate</GroupTitle>
          <FooterLink href="/">Home</FooterLink>
          <FooterLink href="/bounties">Bounty Board</FooterLink>
          <FooterLink href="/profile">My Profile</FooterLink>
        </LinkGroup>
        <LinkGroup>
          <GroupTitle>Learn</GroupTitle>
          <FooterLink href="#">How It Works</FooterLink>
          <FooterLink href="#">Smart Contract</FooterLink>
          <FooterLink href="#">FAQ</FooterLink>
        </LinkGroup>
      </LinksGrid>

      <RightCol>
        <SocialRow>
          <SocialLink href="#" aria-label="GitHub"><FiGithub size={18} /></SocialLink>
          <SocialLink href="#" aria-label="Twitter"><FiTwitter size={18} /></SocialLink>
        </SocialRow>
        <ContractNote>Contract deployed on Sepolia testnet</ContractNote>
      </RightCol>
    </FooterInner>

    <BottomBar>
      <Copyright>© {new Date().getFullYear()} GameQuest — CMPSC 263</Copyright>
      <LegalLinks>
        <LegalLink href="#">Privacy</LegalLink>
        <LegalLink href="#">Terms</LegalLink>
      </LegalLinks>
    </BottomBar>
  </FooterSection>
)

const FooterSection = styled.footer`
  background: #080808;
  border-top: 1px solid #1a1a1a;
`

const FooterInner = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 3.5rem 1.5rem 2rem;
  display: flex;
  gap: 3rem;
  justify-content: space-between;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
  }
`

const LeftCol = styled.div`
  flex: 1;
`

const LogoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin-bottom: 0.75rem;
`

const LogoText = styled.span`
  font-family: 'Orbitron', monospace;
  font-size: 1.1rem;
  font-weight: 700;
  color: #f0f0f0;
  letter-spacing: 0.08em;
`

const Tagline = styled.p`
  font-size: 0.85rem;
  color: #505050;
  line-height: 1.6;
`

const LinksGrid = styled.div`
  display: flex;
  gap: 3rem;
`

const LinkGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`

const GroupTitle = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #505050;
  margin-bottom: 0.25rem;
`

const FooterLink = styled(Link)`
  font-size: 0.875rem;
  color: #707070;
  transition: color 0.2s;
  &:hover { color: #f0f0f0; }
`

const RightCol = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.75rem;

  @media (max-width: 768px) {
    align-items: flex-start;
  }
`

const SocialRow = styled.div`
  display: flex;
  gap: 0.75rem;
`

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: #111;
  border: 1px solid #222;
  color: #707070;
  transition: all 0.2s;
  &:hover { color: #f0f0f0; border-color: #3a3a3a; }
`

const ContractNote = styled.p`
  font-size: 0.7rem;
  color: #404040;
  font-family: 'Inter', monospace;
`

const BottomBar = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  border-top: 1px solid #111;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
  }
`

const Copyright = styled.p`
  font-size: 0.78rem;
  color: #404040;
`

const LegalLinks = styled.div`
  display: flex;
  gap: 1.5rem;
`

const LegalLink = styled.a`
  font-size: 0.78rem;
  color: #404040;
  transition: color 0.2s;
  &:hover { color: #707070; }
`

export default Footer
