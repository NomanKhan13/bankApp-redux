import { useDispatch } from "react-redux";
import { createCustomer } from "./customer";

function CreateCustomer() {
  const dispatch = useDispatch();

  function handleCreateAccount(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const fullName = formData.get("fullname");
    const username = formData.get("username");
    const pin = formData.get("pin");
    dispatch(createCustomer(fullName, username, pin));
    e.target.reset();
  }

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6 text-[#272343]">
        Create your account
      </h2>
      <form onSubmit={handleCreateAccount} className="space-y-2">
        <div className="flex flex-col">
          <label htmlFor="fullname" className="py-2 text-[#272343]">
            Full Name
          </label>
          <input
            type="text"
            name="fullname"
            id="fullname"
            className="text-[#272343] outline-none ring-2 ring-zinc-200 focus:ring-[#ffd803] rounded-md p-2"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="username" className="py-2 text-[#272343]">
            username
          </label>
          <input
            type="text"
            name="username"
            id="username"
            className="text-[#272343] outline-none ring-2 ring-zinc-200 focus:ring-[#ffd803] rounded-md p-2"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="pin" className="py-2 text-[#272343]">
            Pin
          </label>
          <input
            type="text"
            name="number"
            id="pin"
            className="text-[#272343] outline-none ring-2 ring-zinc-200 focus:ring-[#ffd803] rounded-md p-2"
          />
        </div>
        <button className="px-6 py-3 w-full mt-4 bg-[#ffd803] text-[#272343] rounded-md shadow cursor-pointer hover:brightness-75 transition">
          Create Customer
        </button>
      </form>
    </div>
  );
}
export default CreateCustomer;
