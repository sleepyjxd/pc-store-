import { useState } from "react";

export default function AdminPanel({ products, setProducts }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const addProduct = () => {
    if (!name || !description || !price) return; // simple validation
    const newProduct = {
      id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1,
      name,
      description,
      price: Number(price),
      image: image || "https://via.placeholder.com/300x200",
    };
    setProducts([...products, newProduct]);
    setName("");
    setDescription("");
    setPrice("");
    setImage("");
  };

  const deleteProduct = (id) => {
    const updated = products.filter(product => product.id !== id);
    setProducts(updated);
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow mb-6">
      <h2 className="font-bold text-xl mb-4">Admin Panel</h2>

      <div className="flex flex-wrap gap-2 mb-4">
        <input
          className="border p-1"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="border p-1"
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
        />
        <input
          className="border p-1"
          placeholder="Price"
          type="number"
          value={price}
          onChange={e => setPrice(e.target.value)}
        />
        <input
          className="border p-1"
          placeholder="Image URL"
          value={image}
          onChange={e => setImage(e.target.value)}
        />
        <button
          onClick={addProduct}
          className="bg-green-600 text-white px-4 py-1 rounded hover:bg-green-700"
        >
          Add Product
        </button>
      </div>

      <h3 className="font-semibold mb-2">Existing Products:</h3>
      <ul className="space-y-2">
        {products.map(product => (
          <li key={product.id} className="flex justify-between items-center border p-2 rounded bg-white">
            <span>{product.name} - R{product.price}</span>
            <button
              onClick={() => deleteProduct(product.id)}
              className="bg-red-600 text-white px-2 py-0.5 rounded hover:bg-red-700"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
