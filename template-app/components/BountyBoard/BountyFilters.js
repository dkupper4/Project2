// Filter and search bar for the bounty board — controls what cards are shown
import React from 'react'
import styled from 'styled-components'
import { FiSearch, FiFilter } from 'react-icons/fi'

const STATUS_OPTIONS = ['all', 'open', 'in_review', 'completed', 'cancelled']
const SORT_OPTIONS = [
  { value: 'newest',  label: 'Newest' },
  { value: 'highest', label: 'Highest Reward' },
  { value: 'most_submissions', label: 'Most Active' },
]
const CATEGORY_OPTIONS = ['all', 'speedrun', 'achievement', 'challenge', 'tournament']

const BountyFilters = ({ filters, onChange, totalCount }) => {
  const handleSearch = (e) => onChange({ ...filters, search: e.target.value })
  const handleStatus = (status) => onChange({ ...filters, status })
  const handleSort = (e) => onChange({ ...filters, sort: e.target.value })
  const handleCategory = (e) => onChange({ ...filters, category: e.target.value })

  return (
    <FiltersWrap>
      <TopRow>
        <SearchWrap>
          <FiSearch size={15} color="#505050" />
          <SearchInput
            placeholder="Search bounties..."
            value={filters.search}
            onChange={handleSearch}
          />
        </SearchWrap>

        <SelectGroup>
          <StyledSelect value={filters.category} onChange={handleCategory} aria-label="Category">
            {CATEGORY_OPTIONS.map((c) => (
              <option key={c} value={c}>{c === 'all' ? 'All Categories' : capitalize(c)}</option>
            ))}
          </StyledSelect>

          <StyledSelect value={filters.sort} onChange={handleSort} aria-label="Sort">
            {SORT_OPTIONS.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </StyledSelect>
        </SelectGroup>
      </TopRow>

      <BottomRow>
        <StatusTabs>
          <FiFilter size={13} color="#404040" />
          {STATUS_OPTIONS.map((s) => (
            <StatusTab
              key={s}
              $active={filters.status === s}
              onClick={() => handleStatus(s)}
            >
              {s === 'all' ? 'All' : capitalize(s.replace('_', ' '))}
            </StatusTab>
          ))}
        </StatusTabs>
        <ResultCount>{totalCount} bounti{totalCount !== 1 ? 'es' : 'y'}</ResultCount>
      </BottomRow>
    </FiltersWrap>
  )
}

const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1)

const FiltersWrap = styled.div`
  background: #111;
  border: 1px solid #1f1f1f;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

const TopRow = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
`

const SearchWrap = styled.div`
  flex: 1;
  min-width: 200px;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: #0d0d0d;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  padding: 0.5rem 0.85rem;
  transition: border-color 0.2s;

  &:focus-within {
    border-color: #3a3a3a;
  }
`

const SearchInput = styled.input`
  flex: 1;
  background: none;
  border: none;
  outline: none;
  color: #f0f0f0;
  font-size: 0.875rem;

  &::placeholder {
    color: #404040;
  }
`

const SelectGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
`

const StyledSelect = styled.select`
  background: #0d0d0d;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  color: #a0a0a0;
  font-size: 0.82rem;
  padding: 0.5rem 0.85rem;
  outline: none;
  cursor: pointer;
  transition: border-color 0.2s;

  &:hover, &:focus {
    border-color: #3a3a3a;
    color: #f0f0f0;
  }

  option {
    background: #111;
    color: #f0f0f0;
  }
`

const BottomRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  flex-wrap: wrap;
`

const StatusTabs = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  flex-wrap: wrap;
`

const StatusTab = styled.button`
  padding: 0.3rem 0.75rem;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid ${({ $active }) => $active ? '#22c55e44' : '#1f1f1f'};
  background: ${({ $active }) => $active ? '#0d2010' : 'transparent'};
  color: ${({ $active }) => $active ? '#22c55e' : '#505050'};
  cursor: pointer;
  transition: all 0.2s;
  text-transform: capitalize;

  &:hover {
    color: #a0a0a0;
    border-color: #2a2a2a;
  }
`

const ResultCount = styled.span`
  font-size: 0.75rem;
  color: #404040;
  font-weight: 500;
`

export default BountyFilters
