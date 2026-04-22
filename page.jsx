"use client";
import { useState, useEffect } from "react";
import { ShoppingCart, User } from "lucide-react";

const fakeDB = [
  { id: 1, name: "Paracetamol", price: 3.5, stock: 20 },
  { id: 2, name: "Ibuprofeno", price: 4.2, stock: 15 },
  { id: 3, name: "Vitamina C", price: 6.0, stock: 10 },
  { id: 4, name: "Gel hidroalcohólico", price: 2.5, stock: 30 }
];

export default function Page() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    setProducts(fakeDB);
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const total = cart.reduce((acc, p) => acc + p.price * p.quantity, 0);

  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <header className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Farmacia+</h1>
        <div className="flex gap-4">
          <User /> {user ? user.email : "Invitado"}
          <ShoppingCart /> {cart.length}
        </div>
      </header>

      <input
        placeholder="Buscar..."
        className="border p-2 mb-6 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products
          .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
          .map((p) => (
            <div key={p.id} className="border p-4 rounded">
              <h2 className="font-bold">{p.name}</h2>
              <p>{p.price} €</p>
              <button onClick={() => addToCart(p)}>Añadir</button>
            </div>
          ))}
      </div>

      <div className="mt-8 border-t pt-4">
        <h2 className="text-xl font-bold">Carrito</h2>
        <p>Total: {total.toFixed(2)} €</p>
      </div>
    </div>
  );
}
