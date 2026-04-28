// Modal for submitting proof on a bounty — IPFS link + description + type selector
import React, { useState, useCallback } from 'react'
import styled from 'styled-components'
import { FiX, FiUploadCloud, FiAlertCircle } from 'react-icons/fi'

const PROOF_TYPES = ['Video Link', 'Screenshot URL', 'Replay File', 'Other']

const SubmitProofModal = ({ bounty, onClose, onSubmit }) => {
  const [form, setForm] = useState({ proofLink: '', proofType: 'Video Link', note: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }, [])

  const validate = () => {
    const errs = {}
    if (!form.proofLink.trim()) errs.proofLink = 'Proof link is required'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setSubmitting(true)
    // Will call smart contract submitProof() + upload to IPFS via web3.storage
    await new Promise((r) => setTimeout(r, 1000))
    onSubmit({ bountyId: bounty.id, ...form })
    setSubmitting(false)
    onClose()
  }

  return (
    <Overlay onClick={(e) => e.target === e.currentTarget && onClose()}>
      <ModalBox>
        <ModalHeader>
          <div>
            <ModalTitle><FiUploadCloud color="#8b5cf6" /> Submit Proof</ModalTitle>
            <BountyRef>{bounty.title}</BountyRef>
          </div>
          <CloseButton onClick={onClose} aria-label="Close"><FiX size={20} /></CloseButton>
        </ModalHeader>

        <RewardRow>
          Reward: <RewardValue>{bounty.reward} tBNB</RewardValue>
        </RewardRow>

        <form onSubmit={handleSubmit}>
          <Field>
            <Label htmlFor="proofType">Proof Type</Label>
            <Select id="proofType" name="proofType" value={form.proofType} onChange={handleChange}>
              {PROOF_TYPES.map((t) => <option key={t}>{t}</option>)}
            </Select>
          </Field>

          <Field>
            <Label htmlFor="proofLink">Proof Link *</Label>
            <Input
              id="proofLink"
              name="proofLink"
              value={form.proofLink}
              onChange={handleChange}
              placeholder="https://youtube.com/watch?v=... or IPFS link"
              $error={!!errors.proofLink}
            />
            {errors.proofLink && <FieldError><FiAlertCircle size={11} />{errors.proofLink}</FieldError>}
            <FieldHint>This link will be pinned to IPFS and recorded on-chain</FieldHint>
          </Field>

          <Field>
            <Label htmlFor="note">Additional Notes (optional)</Label>
            <Textarea
              id="note"
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Describe your proof, timestamps, conditions met..."
              rows={3}
            />
          </Field>

          <IpfsNote>
            <FiAlertCircle size={13} color="#8b5cf6" />
            <span>Your submission will be permanently stored on IPFS and the proof hash recorded on-chain. This cannot be edited after submission.</span>
          </IpfsNote>

          <ModalFooter>
            <CancelButton type="button" onClick={onClose}>Cancel</CancelButton>
            <SubmitButton type="submit" disabled={submitting}>
              {submitting ? 'Submitting...' : 'Submit Proof'}
            </SubmitButton>
          </ModalFooter>
        </form>
      </ModalBox>
    </Overlay>
  )
}

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  padding: 1rem;
  backdrop-filter: blur(4px);
`

const ModalBox = styled.div`
  background: #111;
  border: 1px solid #2a2a2a;
  border-radius: 16px;
  width: 100%;
  max-width: 480px;
  padding: 1.75rem;
`

const ModalHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  margin-bottom: 1.25rem;
  gap: 1rem;
`

const ModalTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.1rem;
  color: #f0f0f0;
  margin-bottom: 0.25rem;
`

const BountyRef = styled.p`
  font-size: 0.8rem;
  color: #606060;
  font-family: 'Orbitron', monospace;
`

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #505050;
  flex-shrink: 0;
  &:hover { color: #f0f0f0; }
`

const RewardRow = styled.div`
  font-size: 0.8rem;
  color: #707070;
  margin-bottom: 1.25rem;
  padding: 0.6rem 0.85rem;
  background: #1a1500;
  border-radius: 8px;
  border: 1px solid #f59e0b22;
`

const RewardValue = styled.span`
  font-family: 'Orbitron', monospace;
  color: #f59e0b;
  font-weight: 700;
  margin-left: 0.4rem;
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1rem;
`

const Label = styled.label`
  font-size: 0.8rem;
  font-weight: 600;
  color: #a0a0a0;
`

const baseInput = `
  background: #0d0d0d;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  color: #f0f0f0;
  font-size: 0.875rem;
  padding: 0.6rem 0.85rem;
  outline: none;
  width: 100%;
  transition: border-color 0.2s;
  &::placeholder { color: #404040; }
  &:focus { border-color: #3a3a3a; }
`

const Input = styled.input`
  ${baseInput}
  border-color: ${({ $error }) => $error ? '#ef4444' : '#2a2a2a'};
`

const Textarea = styled.textarea`
  ${baseInput}
  resize: vertical;
  min-height: 80px;
`

const Select = styled.select`
  ${baseInput}
  cursor: pointer;
  option { background: #111; }
`

const FieldError = styled.span`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.72rem;
  color: #ef4444;
`

const FieldHint = styled.span`
  font-size: 0.7rem;
  color: #404040;
`

const IpfsNote = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  background: #130f1f;
  border: 1px solid #8b5cf622;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  margin-bottom: 1.5rem;
  font-size: 0.8rem;
  color: #6b4fa0;
  line-height: 1.5;
`

const ModalFooter = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
`

const CancelButton = styled.button`
  padding: 0.6rem 1.25rem;
  border-radius: 8px;
  background: transparent;
  color: #707070;
  border: 1px solid #2a2a2a;
  font-size: 0.875rem;
  transition: all 0.2s;
  &:hover { color: #f0f0f0; }
`

const SubmitButton = styled.button`
  padding: 0.6rem 1.5rem;
  border-radius: 8px;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: #fff;
  font-size: 0.875rem;
  font-weight: 700;
  border: none;
  transition: all 0.2s;
  &:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 16px #8b5cf644; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`

export default SubmitProofModal
