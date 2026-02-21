export default function Dashboard() {
  const cards = [
    { title: "LOUD", value: "500g", color: "bg-blue-500" },
    { title: "FOREIGN", value: "300g", color: "bg-green-500" },
    { title: "SHASH", value: "50Kg", color: "bg-purple-500" },
    { title: "Debt", value: "KSH 15,000", color: "bg-red-500" },
    { title: "Expenses", value: "KSH 8,000", color: "bg-yellow-500" },
     { title: "Total Sales", value: "KSH 80,000", color: "bg-green-500" },
  ];

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-6 text-gray-700">
        Dashboard Overview
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`${card.color} text-white p-6 rounded-2xl shadow-lg transform hover:scale-105 transition duration-300`}
          >
            <h3 className="text-sm opacity-80">{card.title}</h3>
            <p className="text-3xl font-bold mt-2">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}