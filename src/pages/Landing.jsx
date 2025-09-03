import financeImg from "../assets/personal-finance-landing.svg";
function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#004643] text-center">
      <h1 className="text-4xl font-bold mb-6 text-[#fffffe]">
        Welcome to Personal Bank
      </h1>
      <div className="h-60 w-60">
        <img src={financeImg} className="h-full w-full" alt="" />
      </div>
      <p className="text-[#abd1c6] mb-8">
        Track your accounts, transactions, and loans easily.
      </p>
      <div className="flex gap-4">
        <a
          to="/login"
          className="px-6 py-3 bg-[#f9bc60] text-[#001e1d] rounded-md shadow hover:bg-blue-700 transition"
        >
          Login
        </a>
        <a
          to="/signup"
          className="px-6 py-3 bg-[#f9bc60] text-[#001e1d] rounded-md shadow hover:bg-green-700 transition"
        >
          Sign Up
        </a>
      </div>
    </div>
  );
}
export default LandingPage;
