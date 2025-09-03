function RegisterPage() {
  return (
    <div className="min-h-screen max-w-md w-full mx-auto flex flex-col items-center justify-center bg-[#fffffe]">
      <h2 className="text-3xl font-bold mb-6 text-[#272343]">
        Register your account
      </h2>
      <form className="w-3/4 space-y-2">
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
            Email Address
          </label>
          <input
            type="email"
            name="username"
            id="username"
            className="text-[#272343] outline-none ring-2 ring-zinc-200 focus:ring-[#ffd803] rounded-md p-2"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password" className="py-2 text-[#272343]">
            Password
          </label>
          <input
            type="text"
            name="password"
            id="password"
            className="text-[#272343] outline-none ring-2 ring-zinc-200 focus:ring-[#ffd803] rounded-md p-2"
          />
        </div>
        <button className="px-6 py-3 w-full mt-4 bg-[#ffd803] text-[#272343] rounded-md shadow cursor-pointer hover:brightness-75 transition">
          Register
        </button>
      </form>
    </div>
  );
}
export default RegisterPage;
