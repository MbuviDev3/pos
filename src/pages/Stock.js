export default function Stock() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Add Stock
        </h2>

        <form className="space-y-5">

          <select className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition">
            <option>Select Product</option>
            <option>Shash</option>
            <option>Foreign</option>
            <option>Loud</option>
          </select>

          <input
            type="number"
            placeholder="Quantity (grams or kg)"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
          />

          <input
            type="number"
            placeholder="Amount in KSH"
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
          />

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition duration-300">
            Save Stock
          </button>

        </form>
      </div>
    </div>
  );
}