import WalletButton from "./components/WalletButton";

export default function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "80px",
        gap: "20px",
      }}
    >
      <h1>Arc Swap 🚀</h1>

      <WalletButton />
    </div>
  );
}