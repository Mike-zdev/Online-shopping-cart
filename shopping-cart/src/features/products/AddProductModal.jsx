import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addProduct } from './productSlice';

const AddProductModal = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [isOpen, setIsOpen] = useState(false);
   const [description, setDescription] = useState('');
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (name && price && description) {
      dispatch(addProduct({ name, price: Number(price),  description }));
      setName('');
      setPrice('');
       setDescription('');
      setIsOpen(false);
    }
  };

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(true)}
        className="bg-green-600 text-white px-4 py-2 rounded mb-2"
      >
        Add New Product
      </button>

      {isOpen && (
        <div className="bg-white p-4 rounded shadow border">
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 w-full mb-2"
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border p-2 w-full mb-2"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border p-2 w-full mb-2"
          />
          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add
            </button>
            
          </div>
        </div>
      )}
    </div>
  );
};

export default AddProductModal;