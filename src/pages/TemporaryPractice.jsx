import AccountOperations from "@/features/accounts/AccountOperations";
import CreateCustomer from "@/features/customers/CreateCustomer";
import { useSelector } from "react-redux";

const TemporaryPractice = () => {
  const fullName = useSelector((store) => store.customerReducer.fullName);
  return (
    <div className="min-h-screen max-w-md w-full mx-auto flex flex-col items-center justify-center bg-[#fffffe]">
      {fullName ? <AccountOperations /> : <CreateCustomer />}
    </div>
  );
};

export default TemporaryPractice;
