import { combineReducers, createStore } from 'redux';

const initialAccountState = {
  currentBalance: 0,
  loan: 0,
  loanPurpose: '',
  transactions: [],
};

const initialCustomerState = {
  fullName: '',
  username: '',
  pin: null,
  createdAt: '',
};

function customerReducer(state = initialCustomerState, action) {
  switch (action.type) {
    case 'customer/createCustomer':
      return {
        ...state,
        fullName: action.payload.fullName,
        username: action.payload.username,
        pin: action.payload.pin,
        createdAt: action.payload.createdAt,
      };
    case 'customer/updateFullName':
      return { ...state, fullName: action.payload };
    case 'customer/updateUsername':
      return { ...state, userName: action.payload };
    case 'customer/updatePin':
      return { ...state, pin: action.payload };
    default:
      return state;
  }
}

function accountReducer(state = initialAccountState, action) {
  switch (action.type) {
    case 'account/deposit':
      return {
        ...state,
        currentBalance: state.currentBalance + action.payload,
        transactions: [
          ...state.transactions,
          {
            transferTo: 'Self Deposit',
            transferAmt: action.payload,
          },
        ],
      };
    case 'account/withdraw':
      return {
        ...state,
        currentBalance: state.currentBalance - action.payload,
        transactions: [
          ...state.transactions,
          {
            transferTo: 'Self Withdraw',
            transferAmt: action.payload,
          },
        ],
      };
    case 'account/requestLoan':
      return {
        ...state,
        currentBalance: state.currentBalance + action.payload.loanAmt,
        loan: action.payload.loanAmt,
        loanPurpose: action.payload.loanPurpose,
        transactions: [
          ...state.transactions,
          {
            transferTo: 'Took Loan',
            transferAmt: action.payload.loanAmt,
          },
        ],
      };
    case 'account/payLoan':
      // setting loan:0 & then will make state.loan 0, hence bug in transferAmt: 0 (not expected)
      // fix 👇
      const loanAmt = state.loan;
      return {
        ...state,
        currentBalance: state.currentBalance - state.loan,
        loan: 0,
        loanPurpose: '',
        transactions: [
          ...state.transactions,
          { transferTo: 'Paid Loan', transferAmt: loanAmt },
        ],
      };
    case 'account/transfer':
      return {
        ...state,
        currentBalance: state.currentBalance - action.payload.transferAmt,
        transactions: [
          ...state.transactions,
          {
            transferTo: action.payload.transferTo,
            transferAmt: action.payload.transferAmt,
          },
        ],
      };
    default:
      return state;
  }
}

const rootReducer = combineReducers({ accountReducer, customerReducer });
const store = createStore(rootReducer);

function deposit(amount) {
  return { type: 'account/deposit', payload: amount };
}

function withdraw(amount) {
  return { type: 'account/withdraw', payload: amount };
}

function requestLoan(amount, purpose) {
  return {
    type: 'account/requestLoan',
    payload: { loanAmt: amount, loanPurpose: purpose },
  };
}

function payLoan() {
  return { type: 'account/payLoan' };
}

function transfer(amount, to) {
  return {
    type: 'account/transfer',
    payload: { transferAmt: amount, transferTo: to },
  };
}

function createCustomer(fullName, username, pin) {
  const createdAt = new Date().toISOString();
  return {
    type: 'customer/createCustomer',
    payload: { fullName, username, pin, createdAt },
  };
}

function updateFullName(newFullName) {
  return { type: 'account/updateFullName', payload: newFullName };
}
function userName(newUserName) {
  return { type: 'account/userName', payload: newUserName };
}

function updatePin(newPin) {
  return { type: 'account/updatePin', payload: newPin };
}

store.dispatch(deposit(1000));
store.dispatch(withdraw(500));
store.dispatch(requestLoan(100000, 'New laptop'));
console.log(store.getState());
store.dispatch(payLoan());
console.log(store.getState());
store.dispatch(transfer(200, 'Faiz'));
console.log(store.getState());

store.dispatch(createCustomer('Noman Khan', 'nomanCodes', 1111));
console.log(store.getState());
