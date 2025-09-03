const initialAccountState = {
  currentBalance: 0,
  loan: 0,
  loanPurpose: "",
  transactions: [],
};

export default function accountReducer(state = initialAccountState, action) {
  switch (action.type) {
    case "account/deposit":
      return {
        ...state,
        currentBalance: state.currentBalance + action.payload.amount,
        transactions: [
          ...state.transactions,
          {
            id: state.transactions.length + 1,
            type: "Deposit",
            amount: action.payload.amount,
            date: action.payload.createdAt,
            from: "Cash",
            to: "HDFC Bank Account",
            // type: action.payload.type,
            // to: action.payload.to,
            // category: action.payload.category,
            // notes: action.payload.notes,
          },
        ],
      };
    case "account/withdraw":
      if (state.currentBalance < action.payload.amount) {
        alert("Insufficient Balance");
        return state;
      }
      return {
        ...state,
        currentBalance: state.currentBalance - action.payload.amount,
        transactions: [
          ...state.transactions,
          {
            id: state.transactions.length + 1,
            type: "Withdraw",
            amount: action.payload.amount,
            date: action.payload.createdAt,
            from: "HDFC Bank Account",
            to: "Cash",
            // type: action.payload.type,
            // amount: action.payload.amount,
            // date: action.payload.createdAt,
            // from: action.payload.from,
            // to: action.payload.to,
            // category: action.payload.category,
            // notes: action.payload.notes,
          },
        ],
      };
    case "account/requestLoan":
      if (state.loan > 0) {
        alert("You have to pay off your existing loan first");
        return state;
      }
      return {
        ...state,
        currentBalance: state.currentBalance + action.payload.loanAmt,
        loan: action.payload.loanAmt,
        loanPurpose: action.payload.loanPurpose,
        transactions: [
          ...state.transactions,
          {
            id: state.transactions.length + 1,
            type: "Loan",
            amount: action.payload.loanAmt,
            date: action.payload.createdAt,
            from: "HDFC Bank Account",
            to: "Noman",
          },
        ],
      };
    case "account/payLoan":
      // setting loan:0 & then will make state.loan 0, hence bug in transferAmt: 0 (not expected)
      // fix 👇
      const loanAmt = state.loan;
      return {
        ...state,
        currentBalance: state.currentBalance - state.loan,
        loan: 0,
        loanPurpose: "",
        transactions: [
          ...state.transactions,
          {
            id: state.transactions.length + 1,
            type: "Pay Loan",
            date: action.payload.createdAt,
            amount: loanAmt,
            from: "Noman",
            to: "HDFC Bank Account",
          },
        ],
      };
    case "account/transfer":
      if (state.currentBalance < action.payload.transferAmt) {
        alert("Insufficient Balance");
        return state;
      }
      return {
        ...state,
        currentBalance: state.currentBalance - action.payload.transferAmt,
        transactions: [
          ...state.transactions,
          {
            id: state.transactions.length + 1,
            type: "Transfer",
            amount: action.payload.transferAmt,
            date: action.payload.createdAt,
            from: "HDFC Bank Account",
            to: action.payload.to,
          },
        ],
      };
    default:
      return state;
  }
}
export function deposit(amount) {
  const createdAt = new Date();
  return { type: "account/deposit", payload: { amount, createdAt } };
}

export function withdraw(amount) {
  const createdAt = new Date();

  return { type: "account/withdraw", payload: { amount, createdAt } };
}

export function requestLoan(amount, purpose) {
  const createdAt = new Date();
  return {
    type: "account/requestLoan",
    payload: { loanAmt: amount, loanPurpose: purpose, createdAt },
  };
}

export function payLoan() {
  const createdAt = new Date();
  return { type: "account/payLoan", payload: { createdAt } };
}

export function transfer(amount, to) {
  const createdAt = new Date();
  return {
    type: "account/transfer",
    payload: { transferAmt: amount, to, createdAt },
  };
}
