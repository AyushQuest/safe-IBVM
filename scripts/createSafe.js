import Safe from '@safe-global/protocol-kit';
import { ethers } from 'ethers';
import { ibvmContracts } from '../config/safeContracts.js';

const provider = new ethers.JsonRpcProvider('https://rpc-testnet.ibvm.io/');
const signer = new ethers.Wallet('650fe80b3e56248ba2dad4a2331faeb2413fa45df68e37c8b4d16af967cd6cdd', provider);

const safeAccountConfig = {
  owners: ['0x7fDD9D9699A1Dd6a8Db5bd027803887aA166028b'],
  threshold: 1
};

const predictedSafe = {
  safeAccountConfig
};

(async () => {
  const protocolKit = await Safe.init({
    provider: 'https://rpc-testnet.ibvm.io/',
    signer: signer.privateKey,
    predictedSafe,
    contractNetworks: ibvmContracts
  });

  const safeAddress = await protocolKit.getAddress();
  console.log('Predicted Safe:', safeAddress);

  const tx = await protocolKit.createSafeDeploymentTransaction();
  const txResponse = await signer.sendTransaction({
    to: tx.to,
    value: tx.value,
    data: tx.data
  });
  await txResponse.wait();
  console.log('Safe deployed at:', safeAddress);
})();