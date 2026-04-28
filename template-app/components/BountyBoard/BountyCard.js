// Individual bounty card — shows reward, status, game, and context-aware action buttons
import React, { useState, useCallback } from 'react'
import styled from 'styled-components'
import { FiClock, FiUser, FiFileText, FiCheckCircle, FiXCircle } from 'react-icons/fi'
import { useStateContext } from '@/context/StateContext'

const STATUS_CONFIG = {
  open:       { label: 'Open',       color: '#22c55e', bg: '#0d2010' },
  in_review:  { label: 'In Review',  color: '#f59e0b', bg: '#1a1500' },
  completed:  { label: 'Completed',  color: '#60a5fa', bg: '#0a1525' },
  cancelled:  { label: 'Cancelled',  color: '#ef4444', bg: '#1a0a0a' },
}

const CATEGORY_COLORS = {
  speedrun:    '#f59e0b',
  achievement: '#8b5cf6',
  challenge:   '#22c55e',
  tournament:  '#ef4444',
}

const BountyCard = ({ bounty, onSubmitProof, onApprove, onCancel }) => {
  const { walletAddress, truncateAddress } = useStateContext()
  const [expanded, setExpanded] = useState(false)

  const status = STATUS_CONFIG[bounty.status] || STATUS_CONFIG.open
  const isOwner = walletAddress?.toLowerCase() === bounty.poster?.toLowerCase()
  const categoryColor = CATEGORY_COLORS[bounty.category] || '#a0a0a0'

  const handleToggle = useCallback(() => setExpanded((prev) => !prev), [])

  return (
    <Card $statusColor={status.color}>
      <CardTop>
        <GameTag $color={categoryColor}>{bounty.game}</GameTag>
        <StatusBadge $color={status.color} $bg={status.bg}>{status.label}</StatusBadge>
      </CardTop>

      <CardTitle>{bounty.title}</CardTitle>

      {expanded && (
        <CardDescription>{bounty.description}</CardDescription>
      )}

      <MetaRow>
        <MetaItem>
          <FiUser size={12} />
          {truncateAddress(bounty.poster)}
        </MetaItem>
        <MetaItem>
          <FiClock size={12} />
          {bounty.deadline}
        </MetaItem>
        {bounty.submissions > 0 && (
          <MetaItem>
            <FiFileText size={12} />
            {bounty.submissions} submission{bounty.submissions !== 1 ? 's' : ''}
          </MetaItem>
        )}
      </MetaRow>

      <CardBottom>
        <RewardAmount>
          <RewardValue>{bounty.reward}</RewardValue>
          <RewardUnit>tBNB</RewardUnit>
        </RewardAmount>

        <ActionRow>
          <ExpandButton onClick={handleToggle}>
            {expanded ? 'Less' : 'Details'}
          </ExpandButton>

          {bounty.status === 'open' && !isOwner && walletAddress && (
            <ActionButton $variant="primary" onClick={() => onSubmitProof(bounty)}>
              Submit Proof
            </ActionButton>
          )}

          {bounty.status === 'in_review' && isOwner && (
            <ActionButton $variant="success" onClick={() => onApprove(bounty)}>
              <FiCheckCircle size={13} /> Approve
            </ActionButton>
          )}

          {bounty.status === 'open' && isOwner && bounty.submissions === 0 && (
            <ActionButton $variant="danger" onClick={() => onCancel(bounty)}>
              <FiXCircle size={13} /> Cancel
            </ActionButton>
          )}

          {!walletAddress && bounty.status === 'open' && (
            <DisabledButton>Connect to Submit</DisabledButton>
          )}
        </ActionRow>
      </CardBottom>
    </Card>
  )
}

const Card = styled.div`
  background: #111;
  border: 1px solid #1f1f1f;
  border-top: 2px solid ${({ $statusColor }) => $statusColor + '55'};
  border-radius: 12px;
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  transition: border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ $statusColor }) => $statusColor + '44'};
    transform: translateY(-2px);
  }
`

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
`

const GameTag = styled.span`
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ $color }) => $color};
  background: ${({ $color }) => $color + '15'};
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
`

const StatusBadge = styled.span`
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ $color }) => $color};
  background: ${({ $bg }) => $bg};
  border: 1px solid ${({ $color }) => $color + '33'};
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
`

const CardTitle = styled.h3`
  font-family: 'Orbitron', monospace;
  font-size: 0.9rem;
  font-weight: 600;
  color: #f0f0f0;
  line-height: 1.4;
  letter-spacing: 0.03em;
`

const CardDescription = styled.p`
  font-size: 0.82rem;
  color: #707070;
  line-height: 1.65;
`

const MetaRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`

const MetaItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.72rem;
  color: #505050;
  font-family: 'Inter', monospace;
`

const CardBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-top: 0.25rem;
  padding-top: 0.75rem;
  border-top: 1px solid #1a1a1a;
`

const RewardAmount = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
`

const RewardValue = styled.span`
  font-family: 'Orbitron', monospace;
  font-size: 1.3rem;
  font-weight: 700;
  color: #f59e0b;
`

const RewardUnit = styled.span`
  font-size: 0.75rem;
  font-weight: 600;
  color: #907030;
`

const ActionRow = styled.div`
  display: flex;
  gap: 0.5rem;
  align-items: center;
`

const ActionButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.4rem 0.85rem;
  border-radius: 6px;
  font-size: 0.78rem;
  font-weight: 600;
  border: none;
  transition: all 0.2s;

  ${({ $variant }) => $variant === 'primary' && `
    background: #22c55e;
    color: #fff;
    &:hover { background: #16a34a; }
  `}

  ${({ $variant }) => $variant === 'success' && `
    background: #1a3a2a;
    color: #22c55e;
    border: 1px solid #22c55e44;
    &:hover { background: #22c55e; color: #fff; }
  `}

  ${({ $variant }) => $variant === 'danger' && `
    background: #1a0a0a;
    color: #ef4444;
    border: 1px solid #ef444444;
    &:hover { background: #ef4444; color: #fff; }
  `}
`

const ExpandButton = styled.button`
  padding: 0.4rem 0.7rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 500;
  background: transparent;
  color: #505050;
  border: 1px solid #2a2a2a;
  transition: all 0.2s;
  &:hover { color: #a0a0a0; border-color: #3a3a3a; }
`

const DisabledButton = styled.span`
  padding: 0.4rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 500;
  color: #404040;
  border: 1px solid #1f1f1f;
  cursor: default;
`

export default BountyCard
