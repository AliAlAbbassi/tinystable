# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview
TinyStable is a minimal DeFi stablecoin savings application with three main components:
- **Smart Contracts**: Vault contract integrating with Aave for yield generation
- **Backend API**: Express.js service handling blockchain interactions and vault operations
- **Mobile App**: React Native (Expo) application with self-custody wallet functionality

## Common Development Commands

### Full Project
```bash
pnpm install              # Install all dependencies
pnpm dev                  # Run all services in parallel
pnpm build                # Build all packages
pnpm test                 # Run all tests
```

### Smart Contracts
```bash
pnpm contracts:compile    # Compile Solidity contracts
pnpm contracts:test       # Run contract tests
pnpm contracts:deploy     # Deploy to Sepolia testnet
pnpm --filter contracts deploy:local  # Deploy to local network
pnpm --filter contracts node         # Start local Hardhat node
pnpm --filter contracts balance      # Check testnet balance
pnpm --filter contracts faucet       # Get testnet ETH
```

### Backend API
```bash
pnpm backend:dev          # Start backend in development mode (with hot reload)
pnpm backend:start        # Start production server
pnpm --filter backend test         # Run backend tests with Vitest
pnpm --filter backend build        # Build TypeScript to JavaScript
```

### Mobile App
```bash
pnpm mobile:start         # Start Expo development server
pnpm mobile:ios           # Run on iOS simulator
pnpm mobile:android       # Run on Android emulator
pnpm --filter mobile test          # Run React Native tests with Jest
```

## Architecture Overview

### Smart Contract Architecture
The contract system follows a modular inheritance pattern:
- `TinyVault.sol`: Main vault contract combining BaseVault and AaveIntegration
- `BaseVault.sol`: Core vault logic with ERC20-like share accounting
- `AaveIntegration.sol`: Handles Aave pool interactions for yield generation
- Interfaces (`IVault`, `IAaveIntegration`) define external contract interactions
- Libraries (`ShareMath`, `AaveLib`) contain reusable calculation logic

Key contract addresses are configured for Sepolia testnet deployment.

### Backend Service Architecture
The Express.js backend provides:
- `/vault/*`: Vault operations (deposits, withdrawals, balance queries)
- `/aave/*`: Direct Aave integration endpoints
- `/health`: Service health checks

Core services:
- `VaultService`: Manages vault contract interactions using viem
- `BlockchainService`: Handles wallet management and transaction signing
- Uses node-cache for temporary data storage

### Mobile Wallet Architecture
React Native app with:
- **Self-custody wallet**: Private keys stored in Expo SecureStore
- **State management**: Zustand for wallet and vault state
- **Blockchain interaction**: Viem for Ethereum operations
- **Navigation**: React Navigation with bottom tabs
- **Styling**: NativeWind (Tailwind CSS for React Native)

Key flows:
- Wallet creation/import with mnemonic phrases
- Direct contract interaction for deposits/withdrawals
- Real-time balance updates via API polling

## Testing Strategy
- **Contracts**: Hardhat tests in `contracts/test/` using TypeScript
- **Backend**: Vitest tests in `backend/src/**/__tests__/`
- **Mobile**: Jest tests in `mobile/__tests__/`

Run specific test files:
```bash
pnpm --filter contracts test test/TinyVault.test.ts
pnpm --filter backend test vault.test.ts
pnpm --filter mobile test walletStore.test.ts
```

## Environment Configuration
Each package requires a `.env` file:
- **Contracts**: `PRIVATE_KEY`, `SEPOLIA_RPC_URL`, `ETHERSCAN_API_KEY`
- **Backend**: `PORT`, `VAULT_ADDRESS`, `RPC_URL`
- **Mobile**: Configure in app code or via Expo environment variables

## Key Technical Decisions
- **Monorepo structure**: Uses pnpm workspaces for package management
- **TypeScript throughout**: All packages use TypeScript for type safety
- **Viem library**: Used across all packages for Ethereum interactions
- **Testnet focus**: Primary deployment target is Sepolia testnet