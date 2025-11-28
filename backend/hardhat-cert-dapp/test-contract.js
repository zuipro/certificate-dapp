import { ethers } from "ethers";
import * as fs from "fs";
import * as path from "path";

async function main() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
  const signer = await provider.getSigner(0);

  // Read deployed address
  const address = fs.readFileSync("deployed-address.txt", "utf8");
  
  // Read contract ABI
  const contractPath = path.join("artifacts/contracts", "Certificate.sol", "Certificate.json");
  const contractJson = JSON.parse(fs.readFileSync(contractPath, "utf8"));
  
  // Connect to deployed contract
  const contract = new ethers.Contract(address, contractJson.abi, signer);

  // Test: Issue a certificate
  console.log("Issuing certificate...");
  const tx = await contract.issueCertificate("CERT001", "John Doe", "Blockchain");
  await tx.wait();
  console.log("✅ Certificate issued!");

  // Test: Verify certificate
  console.log("Verifying certificate...");
  const result = await contract.verifyCertificate("CERT001");
  console.log("Student:", result[0]);
  console.log("Course:", result[1]);
  console.log("Date:", new Date(Number(result[2]) * 1000).toLocaleString());
}

main().catch(console.error);