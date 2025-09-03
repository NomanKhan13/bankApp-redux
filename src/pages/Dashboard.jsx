const transactions = [
  {
    id: 1,
    type: "Receive",
    amount: 1500,
    date: "2025-08-20",
    from: "Limo",
    to: "HDFC Bank Account",
    category: "Freelance work",
    notes: "",
  },
  {
    id: 2,
    type: "Send",
    amount: 500,
    date: "2025-08-21",
    from: "Kotak Bank Account",
    to: "Sid",
    category: "Shared bill payment",
    notes: "Contribution for dinner bill",
  },
  {
    id: 3,
    type: "Deposit",
    amount: 1200,
    date: "2025-08-22",
    from: "Cash",
    to: "Kotak Bank Account",
  },
  {
    id: 4,
    type: "Withdraw",
    amount: 1200,
    date: "2025-08-22",
    from: "HDFC Bank Account",
    to: "Cash",
  },
  {
    id: 5,
    type: "Self Transfer",
    amount: 1200,
    date: "2025-08-22",
    from: "HDFC Bank Account",
    to: "Kotak Bank Account",
  },
  {
    id: 6,
    type: "Loan",
    amount: 50000,
    date: "2025-08-25",
    from: "ICICI Bank",
    to: "Noman",
    category: "Home loan",
  },
  {
    id: 7,
    type: "Borrow",
    amount: 2000,
    date: "2025-08-26",
    from: "Ali",
    to: "Noman",
    category: "Emergency funds",
  },
  {
    id: 8,
    type: "Lend",
    amount: 3000,
    date: "2025-08-27",
    from: "Noman",
    to: "Ahmed",
    category: "Friend loan",
  },
];

// Helper function to get icon and color based on transaction type
const getTransactionDetails = (type) => {
  switch (type) {
    case "Send":
    case "Withdraw":
      return { icon: "💸", color: "text-red-500", sign: "-" };
    case "Receive":
    case "Deposit":
      return { icon: "💰", color: "text-green-500", sign: "+" };
    case "Self Transfer":
      return { icon: "🔄", color: "text-blue-500", sign: " " }; // Using a space to not show a sign
    case "Lend":
      return { icon: "🤝", color: "text-yellow-500", sign: "-" };
    case "Borrow":
      return { icon: "🤲", color: "text-purple-500", sign: "+" };
    case "Loan":
      return { icon: "🏦", color: "text-blue-500", sign: "+" };
    default:
      return { icon: "✨", color: "text-gray-500", sign: "" };
  }
};

const Dashboard = () => {
  return (
    <div className="min-h-screen max-w-xl w-full mx-auto bg-[#fffffe] p-6 sm:p-10 font-sans text-gray-800">
      {/* Header and Add Transaction Button */}
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#272343]">
          Dashboard
        </h1>
        <button className="bg-[#ffd803] text-[#272343] font-medium p-2 rounded-full shadow-md hover:brightness-90 transition duration-300">
          + Add Transaction
        </button>
      </header>

      {/* Total Balance Section */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-gray-700 flex flex-col">
          <span className="text-sm text-gray-500 font-medium">
            Total Balance
          </span>
          <span className="text-4xl font-bold mt-1">$25,000</span>
        </h2>
      </section>

      {/* Accounts Section */}
      <section className="mb-10 space-y-2">
        <h2 className="text-2xl font-semibold text-[#272343]">Accounts</h2>
        <ul className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          <li className="shrink-0 bg-white rounded-2xl shadow-md p-4 w-48 text-sm hover:shadow-lg transition cursor-pointer">
            <h3 className="font-bold text-gray-700">HDFC Bank</h3>
            <span className="text-gray-500 block mt-1 text-lg font-medium">
              ₹1,500
            </span>
          </li>
          <li className="shrink-0 bg-white rounded-2xl shadow-md p-4 w-48 text-sm hover:shadow-lg transition cursor-pointer">
            <h3 className="font-bold text-gray-700">Kotak Bank</h3>
            <span className="text-gray-500 block mt-1 text-lg font-medium">
              ₹2,500
            </span>
          </li>
          <li className="shrink-0 bg-white rounded-2xl shadow-md p-4 w-48 text-sm hover:shadow-lg transition cursor-pointer">
            <h3 className="font-bold text-700">Cash</h3>
            <span className="text-gray-500 block mt-1 text-lg font-medium">
              ₹5,100
            </span>
          </li>
        </ul>
        <button className="text-[#ffd803] font-semibold">+ Add Account</button>
      </section>

      {/* Transactions Section */}
      <section className="mb-10 space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">
          Recent Transactions
        </h2>
        <ul className="bg-white rounded-2xl shadow-md divide-y divide-gray-200 overflow-hidden">
          {transactions.map((tx) => {
            const { icon, color, sign } = getTransactionDetails(tx.type);
            return (
              <li
                key={tx.id}
                className="flex items-center justify-between p-4 sm:p-6 hover:bg-gray-50 transition duration-150 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`h-12 w-12 flex items-center justify-center rounded-full text-2xl bg-gray-100 ${color}`}
                  >
                    {icon}
                  </div>
                  <div>
                    <p className="font-semibold text-[#272343] text-base">
                      {tx.type} money
                    </p>
                    <p className="text-sm text-gray-500">
                      {tx.from} to {tx.to}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-end text-right">
                  <p className="text-sm text-gray-400">{tx.date}</p>
                  <p className={`font-bold text-lg ${color}`}>
                    {sign}₹ {tx.amount}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
        <button className="text-[#ffd803] font-bold">View all</button>
      </section>

      {/* Financial Statement Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">
          Financial Statement
        </h2>
        <ul className="space-y-4">
          <li className="bg-white p-4 rounded-2xl shadow-md flex justify-between gap-2 border-l-4 border-green-500">
            <span className="font-medium text-gray-700">Total money lent</span>
            <span className="font-bold text-green-600">$25,000</span>
          </li>
          <li className="bg-white p-4 rounded-2xl shadow-md flex justify-between gap-2 border-l-4 border-red-500">
            <span className="font-medium text-gray-700">
              Total money borrowed
            </span>
            <span className="font-bold text-red-600">$1,500</span>
          </li>
          <li className="bg-white p-4 rounded-2xl shadow-md flex justify-between gap-2 border-l-4 border-green-500">
            <span className="font-medium text-gray-700">Total cash</span>
            <span className="font-bold text-green-600">$16,500</span>
          </li>
          <li className="bg-white p-4 rounded-2xl shadow-md flex justify-between gap-2 border-l-4 border-red-500">
            <span className="font-medium text-gray-700">Total in accounts</span>
            <span className="font-bold text-red-600">$9800</span>
          </li>
        </ul>
        <button className="text-[#ffd803] font-bold">View details</button>
      </section>
    </div>
  );
};

export default Dashboard;
