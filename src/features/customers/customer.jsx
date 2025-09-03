const initialCustomerState = {
  fullName: "",
  username: "",
  pin: null,
  createdAt: "",
};

export default function customerReducer(state = initialCustomerState, action) {
  switch (action.type) {
    case "customer/createCustomer":
      return {
        ...state,
        fullName: action.payload.fullName,
        username: action.payload.username,
        pin: action.payload.pin,
        createdAt: action.payload.createdAt,
      };
    case "customer/updateFullName":
      return { ...state, fullName: action.payload };
    case "customer/updateUsername":
      return { ...state, userName: action.payload };
    case "customer/updatePin":
      return { ...state, pin: action.payload };
    default:
      return state;
  }
}

export function createCustomer(fullName, username, pin) {
  const createdAt = new Date().toISOString();
  return {
    type: "customer/createCustomer",
    payload: { fullName, username, pin, createdAt },
  };
}

export function updateFullName(newFullName) {
  return { type: "account/updateFullName", payload: newFullName };
}
export function userName(newUserName) {
  return { type: "account/userName", payload: newUserName };
}

export function updatePin(newPin) {
  return { type: "account/updatePin", payload: newPin };
}
