// Paste your deployed contract address here after deploying from Remix
// ABI goes in contracts/GameQuestABI.json — copy it from the Remix "ABI" button after compiling

export const CONTRACT_ADDRESS = '0xD6C99B12d8B01288eDe28E8255C256e85a015814'

export const BNB_TESTCHAIN = {
  chainId: '0x61',       // 97 in decimal
  chainName: 'BNB Smart Chain Testnet',
  nativeCurrency: { name: 'tBNB', symbol: 'tBNB', decimals: 18 },
  rpcUrls: ['https://data-seed-prebsc-1-s1.binance.org:8545/'],
  blockExplorerUrls: ['https://testnet.bscscan.com'],
}
