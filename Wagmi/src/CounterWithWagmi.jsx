import {
  useAccount,
  useConnect,
  useDisconnect,
  useReadContract,
  useWriteContract,
} from "wagmi";
import { metaMask } from "@wagmi/connectors";
import abi from "./ABI.json";

const LOCAL_CHAIN_ID = 31337;
const CONTRACT_ADDRESS = "0x39dD11C243Ac4Ac250980FA3AEa016f73C509f37";

const CounterWithWagmi = () => {
  const { address, isConnected } = useAccount();
  const { connect } = useConnect();
  const { disconnect } = useDisconnect();

  const { data: readData, refetch } = useReadContract({
    abi,
    address: CONTRACT_ADDRESS,
    functionName: "getCount",
    chainId: LOCAL_CHAIN_ID,
    watch: true,
  });

  const { writeContractAsync } = useWriteContract();

  const increment = async () => {
    await writeContractAsync({
      abi,
      address: CONTRACT_ADDRESS,
      functionName: "increment",
    });
    refetch();
  };

  const decrement = async () => {
    await writeContractAsync({
      abi,
      address: CONTRACT_ADDRESS,
      functionName: "decrement",
    });
    refetch();
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Counter (Wagmi)</h2>
      <p className="text-lg mb-2">Current Count: {readData?.toString() ?? "0"}</p>
      <p className="text-sm mb-4 text-gray-600">
        {isConnected ? `Connected: ${address}` : "Not connected"}
      </p>

      {!isConnected ? (
        <button
          onClick={() => connect({ connector: metaMask() })}
          className="bg-green-500 text-white px-4 py-2 rounded mr-2"
        >
          Connect Wallet
        </button>
      ) : (
        <button
          onClick={() => disconnect()}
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

export default CounterWithWagmi;
