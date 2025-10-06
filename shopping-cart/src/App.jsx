
import React from 'react';
import ProductList from './features/products/ProductList';
import CartTable from './features/cart/CartTable';
import AddProductModal from './features/products/AddProductModal';
import { Provider } from 'react-redux';
import { store } from './store/store';

function App() {
  return (
    <Provider store={store}>
      <div className="p-4 max-w-5xl mx-auto ">
        <h1 className="text-2xl font-bold mb-4 text-center">Products</h1>
        
        <ProductList />
        <AddProductModal />
        <CartTable />
      </div>
    </Provider>
  );
}

export default App;
