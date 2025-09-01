import Safe from '@safe-global/protocol-kit';
import { ethers } from 'ethers';
import { ibvmContracts } from './config/safeContracts.js';

const provider = new ethers.JsonRpcProvider('https://rpc-testnet.ibvm.io/');
const signer = new ethers.Wallet('46ee2a9ebdf97f21389de6a27d63a9319a13adcf4eb2e1719d2fec8d65b0f85b', provider);

(async () => {
  const protocolKit = await Safe.init({
    provider: 'https://rpc-testnet.ibvm.io/',
    signer: signer.privateKey,
    safeAddress: '0xddc44EDbaa0190d3cE6eAFcBD9261579935aad67',
    contractNetworks: ibvmContracts
  });

  const safeTx = await protocolKit.createTransaction({
    transactions: [{
      to: '0x7fDD9D9699A1Dd6a8Db5bd027803887aA166028b',
      value: ethers.parseEther('0.0001').toString(),
      data: '0x'
    }]
  });

  const txResponse = await protocolKit.executeTransaction(safeTx);
  await txResponse.transactionResponse.wait();
  console.log('Transaction executed');
})();