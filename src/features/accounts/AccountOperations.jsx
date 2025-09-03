import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deposit, payLoan, requestLoan, transfer, withdraw } from "./account";

const intl = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const intlDate = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  month: "short",
  day: "2-digit",
});
const AccountOperations = () => {
  const [transactionType, setTransactionType] = useState("deposit");
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [purpose, setPurpose] = useState("");

  const dispatch = useDispatch();
  const { currentBalance, loan, transactions } = useSelector(
    (store) => store.accountReducer,
  );
  const { fullName: name } = useSelector((store) => store.customerReducer);

  function handleTransactions() {
    switch (transactionType) {
      case "deposit":
        dispatch(deposit(amount));
        break;
      case "withdraw":
        dispatch(withdraw(amount));
        break;
      case "transfer":
        dispatch(transfer(amount, to));
        break;
      case "requestLoan":
        dispatch(requestLoan(amount, purpose));
        break;
      default:
        break;
    }
  }

  return (
    <div className="p-6 sm:p-10 font-sans text-gray-800">
      <h2 className="text-2xl sm:text-4xl font-semibold text-[#272343] mb-12">
        Welcome {name}
      </h2>
      {/* Account Status Card */}
      <section className="mb-10 p-6 bg-white rounded-2xl shadow-lg">
        <div className="space-y-2 mb-6">
          <h3 className="text-xl font-semibold text-gray-700">Total Balance</h3>

          <span className="text-4xl font-bold text-[#272343]">
            {intl.format(currentBalance)}
          </span>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-gray-700">
              Loan Outstanding
            </h3>
            <span className="text-4xl font-bold text-red-500">
              {intl.format(loan)}
            </span>
          </div>

          <button
            onClick={() => dispatch(payLoan())}
            className="mt-4 w-full bg-[#ffd803] text-[#272343] font-bold py-3 rounded-full shadow-md hover:brightness-90 transition duration-300"
          >
            Pay Loan
          </button>
        </div>
      </section>
      {/* Transaction Form Card */}
      <section className="p-6 bg-white rounded-2xl shadow-lg mb-10">
        <h3 className="text-2xl font-semibold text-[#272343] mb-6">
          New Transaction
        </h3>

        <select
          onChange={(e) => setTransactionType(e.target.value)}
          name="transaction"
          id="transaction"
          className="w-full mb-6 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffd803] text-gray-700 bg-gray-50"
        >
          <option value="deposit">Deposit</option>
          <option value="withdraw">Withdraw</option>
          <option value="transfer">Transfer</option>
          <option value="requestLoan">Request Loan</option>
        </select>

        {transactionType === "deposit" && (
          <div className="flex flex-col">
            <label htmlFor="deposit" className="font-medium text-gray-600 mb-2">
              Deposit Amount
            </label>
            <input
              type="number"
              name="deposit"
              id="deposit"
              onChange={(e) => setAmount(Number(e.target.value))}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffd803]"
            />
          </div>
        )}

        {transactionType === "withdraw" && (
          <div className="flex flex-col">
            <label
              htmlFor="withdraw"
              className="font-medium text-gray-600 mb-2"
            >
              Withdraw Amount
            </label>
            <input
              type="number"
              name="withdraw"
              id="withdraw"
              onChange={(e) => setAmount(Number(e.target.value))}
              className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffd803]"
            />
          </div>
        )}

        {transactionType === "transfer" && (
          <div className="space-y-4">
            <div className="flex flex-col">
              <label htmlFor="to" className="font-medium text-gray-600 mb-2">
                Tranfer to
              </label>

              <input
                type="text"
                name="to"
                id="to"
                onChange={(e) => setTo(e.target.value)}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffd803]"
              />
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="amount"
                className="font-medium text-gray-600 mb-2"
              >
                Tranfer amount
              </label>

              <input
                type="number"
                name="amount"
                id="amount"
                onChange={(e) => setAmount(Number(e.target.value))}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffd803]"
              />
            </div>
          </div>
        )}

        {transactionType === "requestLoan" && (
          <div className="space-y-4">
            <div className="flex flex-col">
              <label
                htmlFor="purpose"
                className="font-medium text-gray-600 mb-2"
              >
                Loan purpose
              </label>

              <input
                type="text"
                name="purpose"
                id="purpose"
                onChange={(e) => setPurpose(e.target.value)}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffd803]"
              />
            </div>
            <div className="flex flex-col">
              <label
                htmlFor="amount"
                className="font-medium text-gray-600 mb-2"
              >
                Loan amount
              </label>

              <input
                type="number"
                name="amount"
                id="amount"
                onChange={(e) => setAmount(Number(e.target.value))}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#ffd803]"
              />
            </div>
          </div>
        )}
        <button
          onClick={handleTransactions}
          className="mt-4 w-full bg-[#272343] text-white font-bold py-3 rounded-full shadow-md hover:bg-gray-700 transition duration-300"
        >
          Submit
        </button>
      </section>
      {/* Transactions Section */}
      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-semibold text-gray-700">
          Recent Transactions
        </h2>

        {transactions.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No transactions yet!</p>
        ) : (
          <ul className="bg-white rounded-2xl shadow-md divide-y divide-gray-200 overflow-hidden">
            {transactions.map((tx) => (
              <li
                key={tx.id}
                className="flex items-center justify-between p-4 sm:p-6 hover:bg-gray-50 transition duration-150 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`h-12 w-12 flex items-center justify-center rounded-full text-2xl bg-gray-100`}
                  >
                    T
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
                  <p className="text-sm text-gray-400">
                    {intlDate.format(tx.date)}
                  </p>
                  <p className={`font-bold text-lg`}>
                    {intl.format(Number(tx.amount))}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
};

export default AccountOperations;
