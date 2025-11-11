import * as types from './cart.types';

const loadCartFromStorage = (): types.CartState => {
  try {
    const cart = localStorage.getItem('cart');
    if (cart) {
      const parsedCart = JSON.parse(cart);
      // Ensure wishlist exists for backward compatibility
      return {
        items: parsedCart.items || [],
        wishlist: parsedCart.wishlist || [],
        total: parsedCart.total || 0,
        itemCount: parsedCart.itemCount || 0,
      };
    }
  } catch (error) {
    console.error('Failed to load cart from storage:', error);
  }
  return {
    items: [],
    wishlist: [],
    total: 0,
    itemCount: 0,
  };
};

const saveCartToStorage = (state: types.CartState) => {
  try {
    localStorage.setItem('cart', JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save cart to storage:', error);
  }
};

const calculateTotal = (items: types.CartItem[]) => {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
};

const calculateItemCount = (items: types.CartItem[]) => {
  return items.reduce((sum, item) => sum + item.quantity, 0);
};

const initialState: types.CartState = loadCartFromStorage();

const cartReducer = (state = initialState, action: any): types.CartState => {
  let newState: types.CartState;

  switch (action.type) {
    case types.ADD_TO_CART: {
      const existingItem = state.items.find(item => item.productId === action.payload.id);
      let newItems;
      
      if (existingItem) {
        newItems = state.items.map(item =>
          item.productId === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        newItems = [...state.items, { ...action.payload, productId: action.payload.id, quantity: 1 }];
      }

      newState = {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
        itemCount: calculateItemCount(newItems),
      };
      saveCartToStorage(newState);
      return newState;
    }

    case types.REMOVE_FROM_CART: {
      const newItems = state.items.filter(item => item.productId !== action.payload);
      newState = {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
        itemCount: calculateItemCount(newItems),
      };
      saveCartToStorage(newState);
      return newState;
    }

    case types.UPDATE_CART_QUANTITY: {
      const newItems = state.items.map(item =>
        item.productId === action.payload.productId
          ? { ...item, quantity: action.payload.quantity }
          : item
      ).filter(item => item.quantity > 0);
      
      newState = {
        ...state,
        items: newItems,
        total: calculateTotal(newItems),
        itemCount: calculateItemCount(newItems),
      };
      saveCartToStorage(newState);
      return newState;
    }

    case types.CLEAR_CART:
      newState = {
        ...state,
        items: [],
        total: 0,
        itemCount: 0,
      };
      saveCartToStorage(newState);
      return newState;

    case types.ADD_TO_WISHLIST:
      if (!state.wishlist.includes(action.payload)) {
        newState = {
          ...state,
          wishlist: [...state.wishlist, action.payload],
        };
        saveCartToStorage(newState);
        return newState;
      }
      return state;

    case types.REMOVE_FROM_WISHLIST:
      newState = {
        ...state,
        wishlist: state.wishlist.filter(id => id !== action.payload),
      };
      saveCartToStorage(newState);
      return newState;

    default:
      return state;
  }
};

export default cartReducer;
