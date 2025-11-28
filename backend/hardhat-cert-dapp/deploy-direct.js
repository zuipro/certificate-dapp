import { ethers } from "ethers";
import * as fs from "fs";
import * as path from "path";

async function main() {
  // Connect to local Hardhat node
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
  
  // Get first account from Hardhat
  const signer = await provider.getSigner(0);
  console.log("Deploying with account:", signer.address);

  // Read compiled contract
  const contractPath = path.join("artifacts/contracts", "Certificate.sol", "Certificate.json");
  const contractJson = JSON.parse(fs.readFileSync(contractPath, "utf8"));
  
  const abi = contractJson.abi;
  const bytecode = contractJson.bytecode;

  // Deploy
  const factory = new ethers.ContractFactory(abi, bytecode, signer);
  const contract = await factory.deploy();
  
  await contract.waitForDeployment();
  
  const address = await contract.getAddress();
  console.log("✅ Certificate deployed to:", address);
  
  // Save address
  fs.writeFileSync("deployed-address.txt", address);
}

main().catch(console.error);