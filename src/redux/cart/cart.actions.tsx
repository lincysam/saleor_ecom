import * as types from './cart.types';

export const addToCart = (item: Omit<types.CartItem, 'quantity'>) => ({
  type: types.ADD_TO_CART,
  payload: item,
});

export const removeFromCart = (productId: string) => ({
  type: types.REMOVE_FROM_CART,
  payload: productId,
});

export const updateCartQuantity = (productId: string, quantity: number) => ({
  type: types.UPDATE_CART_QUANTITY,
  payload: { productId, quantity },
});

export const clearCart = () => ({
  type: types.CLEAR_CART,
});

export const addToWishlist = (productId: string) => ({
  type: types.ADD_TO_WISHLIST,
  payload: productId,
});

export const removeFromWishlist = (productId: string) => ({
  type: types.REMOVE_FROM_WISHLIST,
  payload: productId,
});
