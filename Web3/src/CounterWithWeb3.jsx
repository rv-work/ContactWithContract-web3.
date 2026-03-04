// CounterWithWeb3.jsx
import { useState } from "react";
import Web3 from "web3";
import abi from "./ABI.json";

const CONTRACT_ADDRESS = "0x39dD11C243Ac4Ac250980FA3AEa016f73C509f37";

const CounterWithWeb3 = () => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [count, setCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  const connectWallet = async () => {
    if (window.ethereum) {
      const _web3 = new Web3(window.ethereum);
      await window.ethereum.request({ method: "eth_requestAccounts" });
      const accounts = await _web3.eth.getAccounts();

      const _contract = new _web3.eth.Contract(abi, CONTRACT_ADDRESS);

      setWeb3(_web3);
      setContract(_contract);
      setAccount(accounts[0]);
      setIsConnected(true);
      console.log("web3 :" , web3)

      const currentCount = await _contract.methods.getCount().call();
      setCount(currentCount);
    } else {
      alert("Install MetaMask");
    }
  };

  const disconnectWallet = () => {
    setWeb3(null);
    setContract(null);
    setAccount("");
    setIsConnected(false);
    setCount(0);
  };

  const increment = async () => {
    await contract.methods.increment().send({ from: account });
    const newCount = await contract.methods.getCount().call();
    setCount(newCount);
  };

  const decrement = async () => {
    await contract.methods.decrement().send({ from: account });
    const newCount = await contract.methods.getCount().call();
    setCount(newCount);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Counter (Web3.js)</h2>
      <p className="text-lg mb-2">Current Count: {count}</p>
      <p className="text-sm mb-4 text-gray-600">
        {isConnected ? `Connected: ${account}` : "Not connected"}
      </p>

      {!isConnected ? (
        <button
          onClick={connectWallet}
          className="bg-green-500 text-white px-4 py-2 rounded mr-2"
        >
          Connect Wallet
        </button>
      ) : (
        <button
          onClick={disconnectWallet}
          className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
        >
          Disconnect
        </button>
      )}

      <button
        onClick={increment}
        disabled={!isConnected}
        className="bg-green-500 text-white px-4 py-2 rounded mr-2"
      >
        Increment
      </button>
      <button
        onClick={decrement}
        disabled={!isConnected}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Decrement
      </button>
    </div>
  );
};

export default CounterWithWeb3;
