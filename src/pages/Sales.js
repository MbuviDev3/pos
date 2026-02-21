export default function Sales() {
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-lg font-bold mb-4">Clerk Daily Sales</h2>

      <form className="space-y-4">

        <select className="w-full p-2 border rounded">
              <option>Select Product</option>
            <option>Shash</option>
            <option>Foreign</option>
            <option>Loud</option>
        </select>

        <input
          type="number"
          placeholder="Quantity"
          className="w-full p-2 border rounded"
        />

        <input
          type="number"
          placeholder="Amount in KSH"
          className="w-full p-2 border rounded"
        />

        <button className="bg-green-600 text-white w-full py-2 rounded">
          Record Sale
        </button>

      </form>
    </div>
  );
}