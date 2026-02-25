import PaymentUI from "./components/PaymentUI";
import "./globals.css";

export default function Home() {
  return (
    <>
      {/* Background shapes */}
      <div className="background-shapes">
        <div className="shape-1"></div>
        <div className="shape-2"></div>
        <div className="shape-3"></div>
      </div>

      <PaymentUI />
    </>
  );
}
