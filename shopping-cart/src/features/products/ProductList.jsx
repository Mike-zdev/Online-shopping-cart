import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../cart/cartSlice';

const ProductList = () => {
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
      {products.map((product) => (
        <div key={product.id} className="border p-4 rounded shadow">
          <h2 className="text-lg font-semibold text-center">{product.name}</h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-gray-600">ETB {product.price}</p>
          <button
            onClick={() => dispatch(addToCart(product))}
            className="mt-2 bg-blue-500 text-white px-3 py-1 rounded block mx-auto"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;