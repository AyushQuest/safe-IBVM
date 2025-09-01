import { ethers } from "ethers";
import dotenv from "dotenv";

dotenv.config();

export function getProvider() {
  return new ethers.JsonRpcProvider(process.env.RPC_URL);
}

export function getSigner() {
  const provider = getProvider();
  return new ethers.Wallet(process.env.PRIVATE_KEY, provider);
}
