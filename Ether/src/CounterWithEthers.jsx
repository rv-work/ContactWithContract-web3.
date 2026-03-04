// CounterWithEthers.jsx
import { useState } from "react";
import { ethers } from "ethers";
import abi from "./ABI.json";

const CONTRACT_ADDRESS = "0x39dD11C243Ac4Ac250980FA3AEa016f73C509f37";

const CounterWithEthers = () => {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [count, setCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  const init = async () => {


    if (window.ethereum) {


      const _provider = new ethers.BrowserProvider(window.ethereum);
      const _signer = await _provider.getSigner();
      const _contract = new ethers.Contract(CONTRACT_ADDRESS, abi, _signer);

      

      setProvider(_provider);
      setSigner(_signer);
      setContract(_contract);
      setIsConnected(true);

      

      console.log("provider : ", provider);
      console.log("signer : ", signer);


      const currentCount = await _contract.getCount();
      setCount(currentCount.toString());
    } else {
      alert("Install MetaMask");
    }
  };

  const disconnect = () => {
    setProvider(null);
    setSigner(null);
    setContract(null);
    setIsConnected(false);
    setCount(0);
  };

  const increment = async () => {
    const tx = await contract.increment();
    await tx.wait();
    const newCount = await contract.getCount();
    setCount(newCount.toString());
  };

  const decrement = async () => {
    const tx = await contract.decrement();
    await tx.wait();
    const newCount = await contract.getCount();
    setCount(newCount.toString());
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Counter (Ethers.js)</h2>
      <p className="text-lg mb-4">Current Count: {count}</p>

      {!isConnected ? (
        <button
          onClick={init}
          className="bg-green-500 text-white px-4 py-2 rounded mr-2"
        >
          Connect Wallet
        </button>
      ) : (
        <button
          onClick={disconnect}
          className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
        >
          Disconnect
        </button>
      )}

      <button
        onClick={increment}
        className="bg-green-500 text-white px-4 py-2 rounded mr-2"
        disabled={!isConnected}
      >
        Increment
      </button>
      <button
        onClick={decrement}
        className="bg-red-500 text-white px-4 py-2 rounded"
        disabled={!isConnected}
      >
        Decrement
      </button>
    </div>
  );
};

export default CounterWithEthers;
