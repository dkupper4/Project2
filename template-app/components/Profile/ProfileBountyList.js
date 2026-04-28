// Tabbed list of the user's bounties — Posted, Submissions, and Won tabs
import React, { useState, useMemo } from 'react'
import styled from 'styled-components'
import Link from 'next/link'
import { FiExternalLink } from 'react-icons/fi'

const TABS = ['Posted', 'Submissions', 'Won']

const STATUS_COLORS = {
  open:       '#22c55e',
  in_review:  '#f59e0b',
  completed:  '#60a5fa',
  cancelled:  '#ef4444',
}

const ProfileBountyList = ({ bounties, submissions, wonBounties }) => {
  const [activeTab, setActiveTab] = useState('Posted')

  const lists = useMemo(() => ({
    Posted:      bounties,
    Submissions: submissions,
    Won:         wonBounties,
  }), [bounties, submissions, wonBounties])

  const currentList = lists[activeTab] || []

  return (
    <Wrap>
      <TabRow>
        {TABS.map((tab) => (
          <Tab key={tab} $active={activeTab === tab} onClick={() => setActiveTab(tab)}>
            {tab}
            <TabCount $active={activeTab === tab}>{lists[tab]?.length ?? 0}</TabCount>
          </Tab>
        ))}
      </TabRow>

      <ListBody>
        {currentList.length === 0 ? (
          <EmptyState>
            {activeTab === 'Posted' && 'No bounties posted yet.'}
            {activeTab === 'Submissions' && 'No submissions made yet.'}
            {activeTab === 'Won' && 'No bounties won yet.'}
          </EmptyState>
        ) : (
          currentList.map((item) => (
            <ListRow key={item.id}>
              <RowLeft>
                <RowTitle>{item.title}</RowTitle>
                <RowMeta>
                  <GameChip>{item.game}</GameChip>
                  {item.createdAt && <RowDate>{item.createdAt}</RowDate>}
                </RowMeta>
              </RowLeft>

              <RowRight>
                <RewardChip>{item.reward} tBNB</RewardChip>
                <StatusChip $color={STATUS_COLORS[item.status] || '#a0a0a0'}>
                  {item.status?.replace('_', ' ')}
                </StatusChip>
                <ViewLink href="/bounties" aria-label="View bounty">
                  <FiExternalLink size={14} />
                </ViewLink>
              </RowRight>
            </ListRow>
          ))
        )}
      </ListBody>
    </Wrap>
  )
}

const Wrap = styled.div`
  background: #111;
  border: 1px solid #1f1f1f;
  border-radius: 16px;
  overflow: hidden;
`

const TabRow = styled.div`
  display: flex;
  border-bottom: 1px solid #1f1f1f;
  padding: 0 1.5rem;
`

const Tab = styled.button`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 1rem 0;
  margin-right: 1.75rem;
  background: none;
  border: none;
  border-bottom: 2px solid ${({ $active }) => $active ? '#22c55e' : 'transparent'};
  color: ${({ $active }) => $active ? '#f0f0f0' : '#606060'};
  font-size: 0.875rem;
  font-weight: ${({ $active }) => $active ? 600 : 400};
  cursor: pointer;
  transition: color 0.2s;

  &:hover { color: #a0a0a0; }
`

const TabCount = styled.span`
  font-size: 0.68rem;
  font-weight: 700;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  background: ${({ $active }) => $active ? '#0d2010' : '#1a1a1a'};
  color: ${({ $active }) => $active ? '#22c55e' : '#505050'};
`

const ListBody = styled.div`
  padding: 0.5rem 0;
`

const EmptyState = styled.div`
  padding: 3rem 1.5rem;
  text-align: center;
  color: #404040;
  font-size: 0.875rem;
`

const ListRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1.5rem;
  border-bottom: 1px solid #0d0d0d;
  transition: background 0.15s;
  flex-wrap: wrap;

  &:last-child { border-bottom: none; }
  &:hover { background: #0d0d0d; }
`

const RowLeft = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`

const RowTitle = styled.span`
  font-size: 0.875rem;
  font-weight: 500;
  color: #e0e0e0;
  font-family: 'Orbitron', monospace;
  font-size: 0.8rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

const RowMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const GameChip = styled.span`
  font-size: 0.68rem;
  font-weight: 700;
  color: #f59e0b;
  background: #1a1500;
  padding: 0.1rem 0.5rem;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
`

const RowDate = styled.span`
  font-size: 0.7rem;
  color: #404040;
`

const RowRight = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
`

const RewardChip = styled.span`
  font-family: 'Orbitron', monospace;
  font-size: 0.8rem;
  font-weight: 700;
  color: #f59e0b;
`

const StatusChip = styled.span`
  font-size: 0.68rem;
  font-weight: 700;
  text-transform: capitalize;
  color: ${({ $color }) => $color};
  background: ${({ $color }) => $color + '15'};
  border: 1px solid ${({ $color }) => $color + '33'};
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
`

const ViewLink = styled(Link)`
  color: #404040;
  display: flex;
  align-items: center;
  transition: color 0.2s;
  &:hover { color: #a0a0a0; }
`

export default ProfileBountyList
