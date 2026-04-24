import { useEffect, useState } from "react";

export default function CoffeeListPage() {
  const [coffees, setCoffees] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleOrder = (coffee) => {
    const auth = JSON.parse(localStorage.getItem("auth"));

    if (!auth) {
      alert("Harus login dulu!");
      return;
    }

    const newOrder = {
      id: Date.now(),
     
      title: coffee.title,
        image: coffee.image || "https://via.placeholder.com/150", 
      userEmail: auth.user.email,
      status: "pending",
    };

    // ambil order lama
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

    // tambah order baru
    const updatedOrders = [...existingOrders, newOrder];

    localStorage.setItem("orders", JSON.stringify(updatedOrders));

    alert("Order berhasil!");
  };
  useEffect(() => {
    const fetchCoffees = async () => {
      try {
        const res = await fetch("https://api.sampleapis.com/coffee/hot");
        const data = await res.json();
        setCoffees(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCoffees();
  }, []);

  if (loading) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">☕ Coffee List</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {coffees.map((coffee, index) => (
          <div
            key={index}
            className="border p-4 rounded shadow hover:shadow-lg"
          >
            <img
              src={coffee.image || "https://via.placeholder.com/150"}
              alt={coffee.title}
              className="w-full h-40 object-cover rounded mb-2"
            />
            <h2 className="font-bold">{coffee.title}</h2>
            <p className="text-sm text-gray-600">{coffee.description}</p>
            <button
              onClick={() => handleOrder(coffee)}
              className="mt-2 bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            >
              Order
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
