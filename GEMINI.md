# Tinystable Project Overview

This document provides a comprehensive overview of the Tinystable project, its architecture, and development conventions.

## 1. Project Purpose

Tinystable is a minimal implementation of a stablecoin savings application that generates yield by integrating with the Aave DeFi protocol. The project is designed to be a learning tool for understanding DeFi lending, self-custody wallets, and mobile-first crypto UX.

The core functionality allows users to deposit USDC, which is then automatically supplied to the Aave protocol to earn interest. Users can withdraw their funds at any time.

## 2. Architecture

The project is a monorepo with three main components:

*   **`contracts`**: Contains the Solidity smart contracts that form the backbone of the application.
*   **`backend`**: A Node.js/Express application that provides a RESTful API for interacting with the smart contracts and external services.
*   **`mobile`**: A React Native mobile application that serves as the user interface.

The architecture follows a classic three-tier model:

1.  **Frontend (Mobile App)**: The user-facing application for interacting with the system.
2.  **Backend (API)**: A middle layer that abstracts the blockchain interactions and provides a simple API for the mobile app.
3.  **Backend (Smart Contracts)**: The on-chain logic that manages user funds and interacts with the Aave protocol.

## 3. Key Technologies

*   **Smart Contracts**: Solidity, Hardhat, OpenZeppelin
*   **Backend**: Node.js, Express, TypeScript, Viem, Ethers.js
*   **Frontend**: React Native, Expo, TypeScript
*   **Package Management**: pnpm workspaces

## 4. Building and Running the Project

The project uses `pnpm` for package management and running scripts.

### 4.1. Prerequisites

*   Node.js (>=18.0.0)
*   pnpm (>=8.0.0)

### 4.2. Installation

To install all dependencies, run the following command from the root of the project:

```bash
pnpm install
```

### 4.3. Running the Project

The project can be run in several ways, depending on the desired workflow.

#### 4.3.1. Running all components concurrently

To run the contracts, backend, and mobile app at the same time, use the following command:

```bash
pnpm dev
```

#### 4.3.2. Running individual components

**Smart Contracts**

To compile the smart contracts:

```bash
pnpm contracts:compile
```

To run the smart contract tests:

```bash
pnpm contracts:test
```

To deploy the smart contracts:

```bash
pnpm contracts:deploy
```

**Backend**

To start the backend server in development mode (with hot-reloading):

```bash
pnpm backend:dev
```

To start the backend server in production mode:

```bash
pnpm backend:start
```

**Mobile App**

To start the mobile app with Expo:

```bash
pnpm mobile:start
```

To run the mobile app on iOS:

```bash
pnpm mobile:ios
```

To run the mobile app on Android:

```bash
pnpm mobile:android
```

## 5. Development Conventions

### 5.1. Coding Style

The project uses Prettier for code formatting. It is recommended to set up your editor to format on save.

### 5.2. Testing

The project has tests for the smart contracts, backend, and mobile app.

*   **Smart Contracts**: Tests are located in the `contracts/test` directory and are run with Hardhat.
*   **Backend**: Tests are located in the `backend/src/services/__tests__` directory and are run with Jest.
*   **Mobile App**: Tests are located in the `mobile/__tests__` directory and are run with Jest.

To run all tests, use the following command:

```bash
pnpm test
```

### 5.3. Contribution Guidelines

While there are no formal contribution guidelines, it is recommended to follow the existing coding style and to write tests for any new features or bug fixes.
