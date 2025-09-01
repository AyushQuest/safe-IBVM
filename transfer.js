import Safe, { EthersAdapter } from '@safe-global/protocol-kit'
import { ethers } from 'ethers'
import { ibvmContracts } from './config/safeContracts.js'

const provider = new ethers.JsonRpcProvider('https://rpc-testnet.ibvm.io/')
const signer = new ethers.Wallet(
  '650fe80b3e56248ba2dad4a2331faeb2413fa45df68e37c8b4d16af967cd6cdd',
  provider
)

const tokenAddress = "0x0000000000000000000000000000000000000000" // ERC20 token in Safe
const recipient = "0xa5c806C2f0E3B05693C5adDd9998Fff3817F215b"   // Who should receive
const amount = ethers.parseUnits("10", 21) // amount with decimals

async function main() {
  // 1. Setup EthAdapter
  const ethAdapter = new EthersAdapter({
    ethers,
    signerOrProvider: signer
  })

  // 2. Connect to existing Safe
  const safeAddress = "0xddc44EDbaa0190d3cE6eAFcBD9261579935aad67"
  const safeSdk = await Safe.create({
    ethAdapter,
    safeAddress,
    contractNetworks: ibvmContracts
  })

  // 3. Encode ERC20 transfer
  const erc20 = new ethers.Contract(tokenAddress, [
    "function transfer(address to, uint256 amount) public returns (bool)"
  ], provider)
  const txData = erc20.interface.encodeFunctionData("transfer", [recipient, amount])

  // 4. Build Safe transaction
  const safeTransaction = await safeSdk.createTransaction({
    transactions: [{
      to: tokenAddress,
      data: txData,
      value: "0"
    }]
  })

  // 5. Sign transaction
  const signedTx = await safeSdk.signTransaction(safeTransaction)

  // 6. Execute (since threshold = 1, your single signature is enough)
  const executeTxResponse = await safeSdk.executeTransaction(signedTx)
  await executeTxResponse.transactionResponse?.wait()

  console.log("✅ Tokens transferred to:", recipient)
}

main()
