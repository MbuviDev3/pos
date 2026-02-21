export default function Expenses() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-red-100 p-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Add Expense
        </h2>

        <form className="space-y-5">

          <input
            type="text"
            placeholder="Expense Description"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition"
          />

          <input
            type="number"
            placeholder="Amount in KSH"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-red-500 outline-none transition"
          />

          <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition duration-300">
            Save Expense
          </button>

        </form>
      </div>
    </div>
  );
}