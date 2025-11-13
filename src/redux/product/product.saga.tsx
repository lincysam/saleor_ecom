import { call, put, takeLatest } from 'redux-saga/effects';
import * as types from './product.types';
import * as actions from './product.actions';
import apolloClient from '@/lib/apolloClient';
import { 
  GET_PRODUCTS, 
  GET_PRODUCT_DETAIL, 
  GET_CATEGORIES, 
  SEARCH_PRODUCTS 
} from '@/graphql/product.queries';
import type { Product, Category } from './product.types';

const SALEOR_CHANNEL = 'default-channel';

// Transform Saleor product to app format
function transformSaleorProduct(saleorProduct: any): Product {
  return {
    id: saleorProduct.id,
    name: saleorProduct.name,
    description: saleorProduct.description || '',
    price: saleorProduct.pricing?.priceRange?.start?.gross?.amount || 0,
    image: saleorProduct.thumbnail?.url || '',
    category: saleorProduct.category?.name || '',
    rating: saleorProduct.rating || 0,
    reviewCount: 0,
    features: [],
    inStock: saleorProduct.isAvailable !== false,
    brand: '',
    discount: 0,
  };
}

// Transform Saleor category to app format
function transformSaleorCategory(saleorCategory: any): Category {
  return {
    id: saleorCategory.id,
    name: saleorCategory.name,
    slug: saleorCategory.slug,
    subcategories: saleorCategory.children?.edges?.map((edge: any) => 
      transformSaleorCategory(edge.node)
    ) || [],
  };
}

function* fetchProductsSaga(action: ReturnType<typeof actions.fetchProductsRequest>): Generator<any, void, any> {
  try {
    const { data } = yield call([apolloClient, 'query'], {
      query: GET_PRODUCTS,
      variables: {
        first: 50,
        channel: SALEOR_CHANNEL,
        filter: action.payload,
      },
    });

    const products = data.products.edges.map((edge: any) => 
      transformSaleorProduct(edge.node)
    );

    yield put(actions.fetchProductsSuccess(products));
  } catch (error: any) {
    yield put(actions.fetchProductsFailure(error.message || 'Failed to fetch products'));
  }
}

function* fetchProductDetailSaga(action: ReturnType<typeof actions.fetchProductDetailRequest>): Generator<any, void, any> {
  try {
    const { data } = yield call([apolloClient, 'query'], {
      query: GET_PRODUCT_DETAIL,
      variables: {
        id: action.payload,
        channel: SALEOR_CHANNEL,
      },
    });

    if (!data.product) {
      yield put(actions.fetchProductDetailFailure('Product not found'));
      return;
    }

    const product = transformSaleorProduct(data.product);
    yield put(actions.fetchProductDetailSuccess(product));
  } catch (error: any) {
    yield put(actions.fetchProductDetailFailure(error.message || 'Failed to fetch product details'));
  }
}

function* fetchCategoriesSaga(): Generator<any, void, any> {
  try {
    const { data } = yield call([apolloClient, 'query'], {
      query: GET_CATEGORIES,
      variables: {
        first: 50,
        channel: SALEOR_CHANNEL,
      },
    });

    const categories = data.categories.edges.map((edge: any) => 
      transformSaleorCategory(edge.node)
    );

    yield put(actions.fetchCategoriesSuccess(categories));
  } catch (error: any) {
    yield put(actions.fetchCategoriesFailure(error.message || 'Failed to fetch categories'));
  }
}

function* searchProductsSaga(action: ReturnType<typeof actions.searchProductsRequest>): Generator<any, void, any> {
  try {
    const { data } = yield call([apolloClient, 'query'], {
      query: SEARCH_PRODUCTS,
      variables: {
        search: action.payload,
        channel: SALEOR_CHANNEL,
        first: 50,
      },
    });

    const products = data.products.edges.map((edge: any) => 
      transformSaleorProduct(edge.node)
    );

    yield put(actions.searchProductsSuccess(products));
  } catch (error: any) {
    yield put(actions.searchProductsFailure(error.message || 'Search failed'));
  }
}

export default function* productSaga() {
  yield takeLatest(types.FETCH_PRODUCTS_REQUEST, fetchProductsSaga);
  yield takeLatest(types.FETCH_PRODUCT_DETAIL_REQUEST, fetchProductDetailSaga);
  yield takeLatest(types.FETCH_CATEGORIES_REQUEST, fetchCategoriesSaga);
  yield takeLatest(types.SEARCH_PRODUCTS_REQUEST, searchProductsSaga);
}
