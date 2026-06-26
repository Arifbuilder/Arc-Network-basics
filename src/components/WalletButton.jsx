import { useState } from "react";

export default function WalletButton() {
  const [address, setAddress] = useState("");

  async function connectWallet() {
    if (!window.ethereum) {
      alert("Please install MetaMask.");
      return;
    }

    try {
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      setAddress(accounts[0]);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <>
      <button onClick={connectWallet}>
        Connect Wallet
      </button>

      {address && (
        <p>
          Connected:
          <br />
          {address}
        </p>
      )}
    </>
  );
}