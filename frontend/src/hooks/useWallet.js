import { useState, useCallback } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS } from "../contract/address";
import { CONTRACT_ABI } from "../contract/abi";

export function useWallet() {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [error, setError] = useState("");

  const connectWallet = useCallback(async () => {
    setError("");
    if (!window.ethereum) {
      setError("MetaMask not found. Please install it.");
      return;
    }
    try {
      // Ask user to connect
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      // Check we're on Sepolia (chainId 11155111)
      const chainId = await window.ethereum.request({ method: "eth_chainId" });
      if (chainId !== "0xaa36a7") {
        setError("Please switch MetaMask to Sepolia testnet.");
        return;
      }

      const _provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await _provider.getSigner();
      const _contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      setAccount(accounts[0]);
      setProvider(_provider);
      setContract(_contract);

      // Re-connect if user switches account
      window.ethereum.on("accountsChanged", (accs) => {
        setAccount(accs[0] || null);
      });
    } catch (err) {
      setError(err.message);
    }
  }, []);

  const disconnect = useCallback(() => {
    setAccount(null);
    setProvider(null);
    setContract(null);
  }, []);

  return { account, provider, contract, error, connectWallet, disconnect };
}