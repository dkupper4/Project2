// Modal shown to a bounty poster to select which submitter to approve as winner
import React, { useState, useEffect } from 'react'
import styled from 'styled-components'
import { FiX, FiCheckCircle, FiExternalLink } from 'react-icons/fi'
import { getSubmissions } from '@/backend/contract'
import { useStateContext } from '@/context/StateContext'

const ApproveModal = ({ bounty, onClose, onApprove }) => {
  const { truncateAddress } = useStateContext()
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [approving, setApproving] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    getSubmissions(bounty.id)
      .then(setSubmissions)
      .catch(() => setError('Failed to load submissions from contract'))
      .finally(() => setLoading(false))
  }, [bounty.id])

  const handleApprove = async (winnerAddress) => {
    setApproving(winnerAddress)
    try {
      await onApprove(bounty.id, winnerAddress)
      onClose()
    } catch (err) {
      setError(err.message || 'Transaction failed')
      setApproving(null)
    }
  }

  return (
    <Overlay onClick={(e) => e.target === e.currentTarget && onClose()}>
      <ModalBox>
        <ModalHeader>
          <div>
            <ModalTitle><FiCheckCircle color="#22c55e" /> Approve Winner</ModalTitle>
            <BountyRef>{bounty.title}</BountyRef>
          </div>
          <CloseButton onClick={onClose}><FiX size={20} /></CloseButton>
        </ModalHeader>

        <RewardRow>Reward: <RewardVal>{bounty.reward} tBNB</RewardVal> — sent directly to winner on approval</RewardRow>

        {loading && <StatusMsg>Loading submissions from contract...</StatusMsg>}
        {error && <ErrorMsg>{error}</ErrorMsg>}

        {!loading && submissions.length === 0 && (
          <StatusMsg>No submissions found on-chain.</StatusMsg>
        )}

        {submissions.map((s, i) => (
          <SubmissionRow key={i}>
            <SubmissionInfo>
              <SubmitterAddress>{truncateAddress(s.submitter)}</SubmitterAddress>
              <ProofLink href={s.proofLink} target="_blank" rel="noopener noreferrer">
                {s.proofType} <FiExternalLink size={11} />
              </ProofLink>
              {s.note && <SubmissionNote>{s.note}</SubmissionNote>}
            </SubmissionInfo>
            <ApproveBtn
              onClick={() => handleApprove(s.submitter)}
              disabled={!!approving}
            >
              {approving === s.submitter ? 'Approving...' : 'Select Winner'}
            </ApproveBtn>
          </SubmissionRow>
        ))}

        <ModalFooter>
          <CancelButton onClick={onClose}>Close</CancelButton>
        </ModalFooter>
      </ModalBox>
    </Overlay>
  )
}

const Overlay = styled.div`
  position: fixed; inset: 0; background: rgba(0,0,0,0.75);
  display: flex; align-items: center; justify-content: center;
  z-index: 200; padding: 1rem; backdrop-filter: blur(4px);
`
const ModalBox = styled.div`
  background: #111; border: 1px solid #2a2a2a; border-radius: 16px;
  width: 100%; max-width: 500px; max-height: 90vh; overflow-y: auto; padding: 1.75rem;
`
const ModalHeader = styled.div`
  display: flex; align-items: flex-start; justify-content: space-between;
  margin-bottom: 1.25rem; gap: 1rem;
`
const ModalTitle = styled.h2`
  display: flex; align-items: center; gap: 0.5rem;
  font-size: 1.1rem; color: #f0f0f0; margin-bottom: 0.25rem;
`
const BountyRef = styled.p`font-size: 0.8rem; color: #606060; font-family: 'Orbitron', monospace;`
const CloseButton = styled.button`
  background: none; border: none; color: #505050; flex-shrink: 0;
  &:hover { color: #f0f0f0; }
`
const RewardRow = styled.div`
  font-size: 0.8rem; color: #707070; margin-bottom: 1.25rem;
  padding: 0.6rem 0.85rem; background: #1a1500;
  border-radius: 8px; border: 1px solid #f59e0b22;
`
const RewardVal = styled.span`
  font-family: 'Orbitron', monospace; color: #f59e0b; font-weight: 700; margin-left: 0.3rem;
`
const StatusMsg = styled.p`
  text-align: center; padding: 2rem; color: #505050; font-size: 0.875rem;
`
const ErrorMsg = styled.p`
  text-align: center; padding: 1rem; color: #ef4444; font-size: 0.82rem;
  background: #1a0a0a; border-radius: 8px; margin-bottom: 1rem;
`
const SubmissionRow = styled.div`
  display: flex; align-items: flex-start; justify-content: space-between; gap: 1rem;
  padding: 1rem; background: #0d0d0d; border: 1px solid #1f1f1f;
  border-radius: 10px; margin-bottom: 0.75rem;
`
const SubmissionInfo = styled.div`display: flex; flex-direction: column; gap: 0.3rem; flex: 1;`
const SubmitterAddress = styled.span`
  font-family: 'Inter', monospace; font-size: 0.82rem; color: #f0f0f0; font-weight: 500;
`
const ProofLink = styled.a`
  display: inline-flex; align-items: center; gap: 0.3rem;
  font-size: 0.75rem; color: #8b5cf6;
  &:hover { text-decoration: underline; }
`
const SubmissionNote = styled.p`font-size: 0.75rem; color: #505050; line-height: 1.5;`
const ApproveBtn = styled.button`
  padding: 0.45rem 1rem; border-radius: 7px; background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff; font-size: 0.78rem; font-weight: 700; border: none; white-space: nowrap;
  transition: all 0.2s; flex-shrink: 0;
  &:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px #22c55e44; }
  &:disabled { opacity: 0.5; cursor: not-allowed; }
`
const ModalFooter = styled.div`display: flex; justify-content: flex-end; margin-top: 1rem;`
const CancelButton = styled.button`
  padding: 0.6rem 1.25rem; border-radius: 8px; background: transparent;
  color: #707070; border: 1px solid #2a2a2a; font-size: 0.875rem;
  transition: all 0.2s; &:hover { color: #f0f0f0; }
`

export default ApproveModal
