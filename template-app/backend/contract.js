// Contract interaction layer — all ethers.js calls live here, pages import from this file
// Replace CONTRACT_ADDRESS in contractConfig.js and drop the ABI into contracts/GameQuestABI.json
// after deploying from Remix, then uncomment each function body.

import { ethers } from 'ethers'
import { CONTRACT_ADDRESS, BNB_TESTCHAIN } from './contractConfig'
import ABI from './contracts/GameQuestABI.json'

// Returns a read-only provider connected to BNB Testchain
function getProvider() {
  return new ethers.JsonRpcProvider(BNB_TESTCHAIN.rpcUrls[0])
}

// Returns a signer-backed contract instance using the connected MetaMask wallet
async function getSignerContract() {
  const provider = new ethers.BrowserProvider(window.ethereum)
  const signer = await provider.getSigner()
  return new ethers.Contract(CONTRACT_ADDRESS, ABI, signer)
}

// Returns a read-only contract instance (no wallet needed)
function getReadContract() {
  return new ethers.Contract(CONTRACT_ADDRESS, ABI, getProvider())
}

// ─── READS (calls smart contract, costs no gas) ──────────────────────────────

// Fetch all bounties from the contract
// Returns array of bounty objects shaped to match the frontend's data model
export async function getBounties() {
  const contract = getReadContract()
  const raw = await contract.getBounties()
  return raw.map((b, i) => ({
    id:          i,
    title:       b.title,
    game:        b.game,
    category:    b.category,
    description: b.description,
    reward:      ethers.formatEther(b.reward),   // wei → ETH string
    status:      ['open', 'in_review', 'completed', 'cancelled'][Number(b.status)],
    poster:      b.poster,
    submissions: Number(b.submissionCount),
    deadline:    new Date(Number(b.deadline) * 1000).toISOString().split('T')[0],
    createdAt:   new Date(Number(b.createdAt) * 1000).toISOString().split('T')[0],
  }))
}

// Fetch all submissions for a specific bounty by its on-chain index
export async function getSubmissions(bountyId) {
  const contract = getReadContract()
  const raw = await contract.getSubmissions(bountyId)
  return raw.map((s) => ({
    submitter: s.submitter,
    proofLink: s.proofLink,
    proofType: s.proofType,
    note:      s.note,
  }))
}

// ─── WRITES (state-changing, costs gas, requires MetaMask confirmation) ──────

// Post a new bounty — ETH reward is locked in the contract on submission
// reward is a string like "0.5" (ETH), converted to wei internally
export async function postBounty(game, category, title, description, reward, deadlineTimestamp) {
  const contract = await getSignerContract()
  const tx = await contract.postBounty(
    game,
    category,
    title,
    description,
    deadlineTimestamp,
    { value: ethers.parseEther(reward) }   // sends ETH with the transaction
  )
  await tx.wait()   // wait for the block to be mined
  return tx
}

// Submit proof for a bounty — stores the proof hash on-chain and links to IPFS
export async function submitProof(bountyId, proofLink, proofType, note) {
  const contract = await getSignerContract()
  const tx = await contract.submitProof(bountyId, proofLink, proofType, note)
  await tx.wait()
  return tx
}

// Approve a submission as the winner — releases the locked ETH to the winner's wallet
export async function approveSubmission(bountyId, winnerAddress) {
  const contract = await getSignerContract()
  const tx = await contract.approveSubmission(bountyId, winnerAddress)
  await tx.wait()
  return tx
}

// Cancel an open bounty with no submissions — refunds ETH to the poster
export async function cancelBounty(bountyId) {
  const contract = await getSignerContract()
  const tx = await contract.cancelBounty(bountyId)
  await tx.wait()
  return tx
}

// ─── NETWORK HELPER ──────────────────────────────────────────────────────────

// Prompt MetaMask to switch to (or add) BNB Testchain if the user is on the wrong network
export async function ensureBNBTestchain() {
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: BNB_TESTCHAIN.chainId }],
    })
  } catch (err) {
    // Chain not added yet — ask MetaMask to add it
    if (err.code === 4902) {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [BNB_TESTCHAIN],
      })
    } else {
      throw err
    }
  }
}
