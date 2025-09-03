import { combineReducers, createStore } from "redux";
import accountReducer from "./features/accounts/account";
import customerReducer from "./features/customers/customer";

const rootReducer = combineReducers({ accountReducer, customerReducer });
const store = createStore(rootReducer);
export default store;

// store.dispatch(deposit(1000));
// store.dispatch(withdraw(500));
// store.dispatch(requestLoan(100000, "New laptop"));
// console.log(store.getState());
// store.dispatch(payLoan());
// console.log(store.getState());
// store.dispatch(transfer(200, "Faiz"));
// console.log(store.getState());

// store.dispatch(createCustomer("Noman Khan", "nomanCodes", 1111));
// console.log(store.getState());
