import { createStore, applyMiddleware, combineReducers } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { all } from 'redux-saga/effects';
import authReducer from './auth/auth.reducer';
import productReducer from './product/product.reducer';
import cartReducer from './cart/cart.reducer';
import authSaga from './auth/auth.saga';
import productSaga from './product/product.saga';
import cartSaga from './cart/cart.saga';

const rootReducer = combineReducers({
  auth: authReducer,
  product: productReducer,
  cart: cartReducer,
});

function* rootSaga() {
  yield all([
    authSaga(),
    productSaga(),
    cartSaga(),
  ]);
}

const sagaMiddleware = createSagaMiddleware();

const store = createStore(
  rootReducer,
  applyMiddleware(sagaMiddleware)
);

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof rootReducer>;
export default store;
