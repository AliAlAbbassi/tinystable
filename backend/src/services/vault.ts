import { formatEther, Address } from 'viem';
import { getCache, setCache, delCache } from './cache.service';
import { getEthPrice, getAaveData } from './api.service';
import { getVaultContractData, getUserContractData, depositToContract, withdrawFromContract } from './blockchain.service';
import { validateAddress, validateAmount, validatePrivateKey } from './validation.service';
import { VaultStats, UserBalance, TransactionResult } from './types';

export const getVaultStats = async (): Promise<VaultStats> => {
  const cacheKey = 'vault-stats';
  const cached = getCache<VaultStats>(cacheKey);
  if (cached) return cached;

  try {
    const [vaultData, ethPriceData, aaveData] = await Promise.all([
      getVaultContractData(),
      getEthPrice(),
      getAaveData(),
    ]);

    const [totalAssets, totalSupply, apy] = vaultData.map(r => r.result);

    const ethPriceUSD = ethPriceData?.ethereum?.usd || 0;
    const totalAssetsEth = parseFloat(formatEther(totalAssets as bigint));
    const tvlUSD = ethPriceUSD > 0 ? totalAssetsEth * ethPriceUSD : 0;

    const aaveEthTvl = aaveData?.currentChainTvls?.Ethereum || 0;
    const aaveFormattedTvl = aaveEthTvl > 0 ? `$${(aaveEthTvl / 1e9).toFixed(1)}B` : 'N/A';

    const stats: VaultStats = {
      totalAssets: totalAssetsEth.toFixed(6),
      totalSupply: parseFloat(formatEther(totalSupply as bigint)).toFixed(6),
      apy: Number(apy),
      tvl: `$${tvlUSD.toFixed(2)}`,
      userCount: aaveFormattedTvl,
      lastUpdated: new Date().toISOString(),
    };

    setCache(cacheKey, stats);
    return stats;
  } catch (error) {
    console.error('Error fetching vault stats:', error);
    throw error;
  }
};

export const getUserBalance = async (userAddress: string): Promise<UserBalance> => {
  validateAddress(userAddress);

  const cacheKey = `user-balance-${userAddress}`;
  const cached = getCache<UserBalance>(cacheKey);
  if (cached) return cached;

  try {
    const results = await getUserContractData(userAddress as Address);
    const [balance, shares, userYield, deposited] = results.map(r => r.result);

    const userBalance: UserBalance = {
      address: userAddress,
      balance: formatEther(balance as bigint),
      shares: formatEther(shares as bigint),
      yield: formatEther(userYield as bigint),
      depositedAmount: formatEther(deposited as bigint),
      lastUpdated: new Date().toISOString(),
    };

    setCache(cacheKey, userBalance, 10);
    return userBalance;
  } catch (error) {
    console.error('Error fetching user balance:', error);
    throw error;
  }
};

export const deposit = async (
  userAddress: string,
  amount: string,
  privateKey: string
): Promise<TransactionResult> => {
  validateAddress(userAddress);
  validatePrivateKey(privateKey);
  const amountWei = validateAmount(amount);

  const result = await depositToContract(userAddress as Address, amountWei, privateKey);

  delCache(`user-balance-${userAddress}`);
  delCache('vault-stats');

  return result;
};

export const withdraw = async (
  userAddress: string,
  shareAmount: string,
  privateKey: string
): Promise<TransactionResult> => {
  validateAddress(userAddress);
  validatePrivateKey(privateKey);
  const sharesWei = validateAmount(shareAmount);

  const result = await withdrawFromContract(userAddress as Address, sharesWei, privateKey);

  delCache(`user-balance-${userAddress}`);
  delCache('vault-stats');

  return result;
};