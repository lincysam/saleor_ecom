import { call, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';
import * as types from './auth.types';
import * as actions from './auth.actions';

// Mock API endpoint - replace with actual Django backend URL
const API_URL = '/api/auth';

function* loginSaga(action: ReturnType<typeof actions.loginRequest>): Generator<any, void, any> {
  try {
    // Mock API call - replace with actual axios call to Django backend
    const response = yield call(axios.post, `${API_URL}/login`, action.payload);
    yield put(actions.loginSuccess(response.data.user, response.data.token));
  } catch (error: any) {
    yield put(actions.loginFailure(error.response?.data?.message || 'Login failed'));
  }
}

function* signupSaga(action: ReturnType<typeof actions.signupRequest>): Generator<any, void, any> {
  try {
    const response = yield call(axios.post, `${API_URL}/signup`, action.payload);
    yield put(actions.signupSuccess(response.data.user, response.data.token));
  } catch (error: any) {
    yield put(actions.signupFailure(error.response?.data?.message || 'Signup failed'));
  }
}

function* passwordResetSaga(action: ReturnType<typeof actions.passwordResetRequest>): Generator<any, void, any> {
  try {
    yield call(axios.post, `${API_URL}/password-reset`, { email: action.payload });
    yield put(actions.passwordResetSuccess());
  } catch (error: any) {
    yield put(actions.passwordResetFailure(error.response?.data?.message || 'Password reset failed'));
  }
}

export default function* authSaga() {
  yield takeLatest(types.AUTH_LOGIN_REQUEST, loginSaga);
  yield takeLatest(types.AUTH_SIGNUP_REQUEST, signupSaga);
  yield takeLatest(types.AUTH_PASSWORD_RESET_REQUEST, passwordResetSaga);
}
