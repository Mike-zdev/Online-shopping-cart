import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = [
  { id: nanoid(), name: 'Galaxy S25 ', price: 140000, description: 'Samsung smartphone with a high camera quality'  },
  { id: nanoid(), name: 'iphone 16 pro', price: 150000, description: 'Latest Apple iPhone'  },
  { id: nanoid(), name: 'Hp Laptop ', price: 50000, description: 'HP laptop for coders'  },
  
];

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      state.push({ id: nanoid(), ...action.payload });
    },
  },
});

export const { addProduct } = productSlice.actions;
export default productSlice.reducer;