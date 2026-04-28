// Modal for creating a new bounty — collects game, title, description, reward, deadline
import React, { useState, useCallback } from 'react'
import styled from 'styled-components'
import { FiX, FiAlertCircle, FiZap } from 'react-icons/fi'
import { useStateContext } from '@/context/StateContext'

const CATEGORIES = ['speedrun', 'achievement', 'challenge', 'tournament']

const EMPTY_FORM = {
  game: '',
  title: '',
  description: '',
  reward: '',
  category: 'challenge',
  deadline: '',
}

const CreateBountyModal = ({ onClose, onSubmit }) => {
  const { walletAddress } = useStateContext()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }, [])

  const validate = () => {
    const errs = {}
    if (!form.game.trim()) errs.game = 'Game name is required'
    if (!form.title.trim()) errs.title = 'Title is required'
    if (!form.description.trim()) errs.description = 'Description is required'
    if (!form.reward || isNaN(form.reward) || Number(form.reward) <= 0)
      errs.reward = 'Enter a valid tBNB amount'
    if (!form.deadline) errs.deadline = 'Deadline is required'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setSubmitting(true)
    // Will call smart contract postBounty() when backend is wired in
    await new Promise((r) => setTimeout(r, 800))
    onSubmit({
      ...form,
      id: Date.now(),
      poster: walletAddress,
      status: 'open',
      submissions: 0,
      createdAt: new Date().toISOString().split('T')[0],
    })
    setSubmitting(false)
    onClose()
  }

  return (
    <Overlay onClick={(e) => e.target === e.currentTarget && onClose()}>
      <ModalBox>
        <ModalHeader>
          <ModalTitle>
            <FiZap color="#f59e0b" />
            Post a Bounty
          </ModalTitle>
          <CloseButton onClick={onClose} aria-label="Close"><FiX size={20} /></CloseButton>
        </ModalHeader>

        <form onSubmit={handleSubmit}>
          <FieldGrid>
            <Field>
              <Label htmlFor="game">Game *</Label>
              <Input
                id="game"
                name="game"
                value={form.game}
                onChange={handleChange}
                placeholder="e.g. Hollow Knight"
                $error={!!errors.game}
              />
              {errors.game && <FieldError><FiAlertCircle size={11} />{errors.game}</FieldError>}
            </Field>

            <Field>
              <Label htmlFor="category">Category</Label>
              <Select name="category" id="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
                ))}
              </Select>
            </Field>
          </FieldGrid>

          <Field>
            <Label htmlFor="title">Challenge Title *</Label>
            <Input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Beat my 47-minute speedrun time"
              $error={!!errors.title}
            />
            {errors.title && <FieldError><FiAlertCircle size={11} />{errors.title}</FieldError>}
          </Field>

          <Field>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the challenge rules, accepted proof formats, etc."
              rows={4}
              $error={!!errors.description}
            />
            {errors.description && <FieldError><FiAlertCircle size={11} />{errors.description}</FieldError>}
          </Field>

          <FieldGrid>
            <Field>
              <Label htmlFor="reward">Reward (tBNB) *</Label>
              <InputWithSuffix>
                <Input
                  id="reward"
                  name="reward"
                  type="number"
                  step="0.001"
                  min="0"
                  value={form.reward}
                  onChange={handleChange}
                  placeholder="0.5"
                  $error={!!errors.reward}
                  style={{ paddingRight: '3.5rem' }}
                />
                <Suffix>tBNB</Suffix>
              </InputWithSuffix>
              {errors.reward && <FieldError><FiAlertCircle size={11} />{errors.reward}</FieldError>}
            </Field>

            <Field>
              <Label htmlFor="deadline">Deadline *</Label>
              <Input
                id="deadline"
                name="deadline"
                type="date"
                value={form.deadline}
                onChange={handleChange}
                $error={!!errors.deadline}
              />
              {errors.deadline && <FieldError><FiAlertCircle size={11} />{errors.deadline}</FieldError>}
            </Field>
          </FieldGrid>

          <ContractNote>
            <FiAlertCircle size={13} color="#f59e0b" />
            <span>
              <strong>{form.reward || '0'} tBNB</strong> will be locked in the smart contract upon submission.
              Funds are only released when you approve a winner.
            </span>
          </ContractNote>

          <ModalFooter>
            <CancelButton type="button" onClick={onClose}>Cancel</CancelButton>
            <SubmitButton type="submit" disabled={submitting}>
              {submitting ? 'Posting...' : 'Post Bounty'}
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
  max-width: 560px;
  max-height: 90vh;
  overflow-y: auto;
  padding: 1.75rem;
`

const ModalHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
`

const ModalTitle = styled.h2`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.15rem;
  color: #f0f0f0;
`

const CloseButton = styled.button`
  background: none;
  border: none;
  color: #505050;
  display: flex;
  align-items: center;
  transition: color 0.2s;
  &:hover { color: #f0f0f0; }
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1rem;
`

const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

const Label = styled.label`
  font-size: 0.8rem;
  font-weight: 600;
  color: #a0a0a0;
  letter-spacing: 0.03em;
`

const baseInputStyles = `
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
  ${baseInputStyles}
  border-color: ${({ $error }) => $error ? '#ef4444' : '#2a2a2a'};
`

const Textarea = styled.textarea`
  ${baseInputStyles}
  resize: vertical;
  min-height: 90px;
  border-color: ${({ $error }) => $error ? '#ef4444' : '#2a2a2a'};
`

const Select = styled.select`
  ${baseInputStyles}
  cursor: pointer;
  option { background: #111; }
`

const InputWithSuffix = styled.div`
  position: relative;
`

const Suffix = styled.span`
  position: absolute;
  right: 0.85rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 0.75rem;
  font-weight: 700;
  color: #f59e0b;
  pointer-events: none;
`

const FieldError = styled.span`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.72rem;
  color: #ef4444;
`

const ContractNote = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  background: #1a1500;
  border: 1px solid #f59e0b22;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  margin-bottom: 1.5rem;
  font-size: 0.8rem;
  color: #907030;
  line-height: 1.5;

  strong { color: #f59e0b; }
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
  &:hover { color: #f0f0f0; border-color: #3a3a3a; }
`

const SubmitButton = styled.button`
  padding: 0.6rem 1.5rem;
  border-radius: 8px;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  color: #fff;
  font-size: 0.875rem;
  font-weight: 700;
  border: none;
  transition: all 0.2s;
  &:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 16px #22c55e44; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`

export default CreateBountyModal
