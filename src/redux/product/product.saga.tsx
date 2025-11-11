import { call, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';
import * as types from './product.types';
import * as actions from './product.actions';
import { mockProducts, mockCategories } from '@/data/mockData';

const API_URL = '/api/products';

function* fetchProductsSaga(action: ReturnType<typeof actions.fetchProductsRequest>): Generator<any, void, any> {
  try {
    // Using mock data for now - replace with actual Django API call
    // const response = yield call(axios.get, `${API_URL}`, { params: action.payload });
    yield put(actions.fetchProductsSuccess(mockProducts));
  } catch (error: any) {
    yield put(actions.fetchProductsFailure(error.response?.data?.message || 'Failed to fetch products'));
  }
}

function* fetchProductDetailSaga(action: ReturnType<typeof actions.fetchProductDetailRequest>): Generator<any, void, any> {
  try {
    // const response = yield call(axios.get, `${API_URL}/${action.payload}`);
    const product = mockProducts.find(p => p.id === action.payload);
    if (product) {
      yield put(actions.fetchProductDetailSuccess(product));
    } else {
      yield put(actions.fetchProductDetailFailure('Product not found'));
    }
  } catch (error: any) {
    yield put(actions.fetchProductDetailFailure(error.response?.data?.message || 'Failed to fetch product details'));
  }
}

function* fetchCategoriesSaga(): Generator<any, void, any> {
  try {
    // const response = yield call(axios.get, `${API_URL}/categories`);
    yield put(actions.fetchCategoriesSuccess(mockCategories));
  } catch (error: any) {
    yield put(actions.fetchCategoriesFailure(error.response?.data?.message || 'Failed to fetch categories'));
  }
}

function* searchProductsSaga(action: ReturnType<typeof actions.searchProductsRequest>): Generator<any, void, any> {
  try {
    // const response = yield call(axios.get, `${API_URL}/search`, { params: { q: action.payload } });
    const filtered = mockProducts.filter(p => 
      p.name.toLowerCase().includes(action.payload.toLowerCase()) ||
      p.category.toLowerCase().includes(action.payload.toLowerCase())
    );
    yield put(actions.searchProductsSuccess(filtered));
  } catch (error: any) {
    yield put(actions.searchProductsFailure(error.response?.data?.message || 'Search failed'));
  }
}

export default function* productSaga() {
  yield takeLatest(types.FETCH_PRODUCTS_REQUEST, fetchProductsSaga);
  yield takeLatest(types.FETCH_PRODUCT_DETAIL_REQUEST, fetchProductDetailSaga);
  yield takeLatest(types.FETCH_CATEGORIES_REQUEST, fetchCategoriesSaga);
  yield takeLatest(types.SEARCH_PRODUCTS_REQUEST, searchProductsSaga);
}
