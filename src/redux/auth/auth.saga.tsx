import { call, put, takeLatest } from 'redux-saga/effects';
import * as types from './auth.types';
import * as actions from './auth.actions';
import apolloClient from '@/lib/apolloClient';
import { TOKEN_CREATE, ACCOUNT_REGISTER, PASSWORD_RESET_REQUEST, CONFIRM_ACCOUNT, SET_PASSWORD } from '@/graphql/auth.mutations';

// Get channel from environment or use default
const SALEOR_CHANNEL = 'default-channel';

function* loginSaga(action: ReturnType<typeof actions.loginRequest>): Generator<any, void, any> {
  try {
    const { email, password } = action.payload;
    
    const { data } = yield call([apolloClient, 'mutate'], {
      mutation: TOKEN_CREATE,
      variables: { email, password },
    });

    if (data.tokenCreate.errors && data.tokenCreate.errors.length > 0) {
      const errorMessage = data.tokenCreate.errors[0].message;
      yield put(actions.loginFailure(errorMessage));
      return;
    }

    const { token, refreshToken, csrfToken, user } = data.tokenCreate;
    
    // Store tokens in localStorage
    localStorage.setItem('auth_token', token);
    localStorage.setItem('refresh_token', refreshToken);
    localStorage.setItem('csrf_token', csrfToken);
    
    // Transform Saleor user to app user format
    const appUser = {
      id: user.id,
      email: user.email,
      name: `${user.firstName} ${user.lastName}`.trim(),
    };
    
    yield put(actions.loginSuccess(appUser, token));
  } catch (error: any) {
    yield put(actions.loginFailure(error.message || 'Login failed'));
  }
}

function* signupSaga(action: ReturnType<typeof actions.signupRequest>): Generator<any, void, any> {
  try {
    const { email, password, name } = action.payload;
    
    // Split name into firstName and lastName
    const nameParts = name?.split(' ') || [];
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';
    
    const redirectUrl = `${window.location.origin}/confirm-account/`;
    
    const { data } = yield call([apolloClient, 'mutate'], {
      mutation: ACCOUNT_REGISTER,
      variables: {
        email,
        password,
        redirectUrl,
        firstName,
        lastName,
        channel: SALEOR_CHANNEL,
      },
    });

    if (data.accountRegister.errors && data.accountRegister.errors.length > 0) {
      const errorMessage = data.accountRegister.errors[0].message;
      yield put(actions.signupFailure(errorMessage));
      return;
    }

    // Check if account requires confirmation
    if (data.accountRegister.requiresConfirmation) {
      yield put(actions.signupSuccess({ id: '', email, name }, ''));
      return;
    }

    // If no confirmation required, log the user in
    const { data: loginData } = yield call([apolloClient, 'mutate'], {
      mutation: TOKEN_CREATE,
      variables: { email, password },
    });

    if (loginData.tokenCreate.errors && loginData.tokenCreate.errors.length > 0) {
      yield put(actions.signupSuccess({ id: '', email, name }, ''));
      return;
    }

    const { token, refreshToken, csrfToken, user } = loginData.tokenCreate;
    localStorage.setItem('auth_token', token);
    localStorage.setItem('refresh_token', refreshToken);
    localStorage.setItem('csrf_token', csrfToken);
    
    const appUser = {
      id: user.id,
      email: user.email,
      name: `${user.firstName} ${user.lastName}`.trim(),
    };
    
    yield put(actions.signupSuccess(appUser, token));
  } catch (error: any) {
    yield put(actions.signupFailure(error.message || 'Signup failed'));
  }
}

function* passwordResetSaga(action: ReturnType<typeof actions.passwordResetRequest>): Generator<any, void, any> {
  try {
    const email = action.payload;
    const redirectUrl = `${window.location.origin}/reset-password/`;
    
    const { data } = yield call([apolloClient, 'mutate'], {
      mutation: PASSWORD_RESET_REQUEST,
      variables: {
        email,
        redirectUrl,
        channel: SALEOR_CHANNEL,
      },
    });

    if (data.requestPasswordReset.errors && data.requestPasswordReset.errors.length > 0) {
      const errorMessage = data.requestPasswordReset.errors[0].message;
      yield put(actions.passwordResetFailure(errorMessage));
      return;
    }

    yield put(actions.passwordResetSuccess());
  } catch (error: any) {
    yield put(actions.passwordResetFailure(error.message || 'Password reset failed'));
  }
}

function* confirmAccountSaga(action: ReturnType<typeof actions.confirmAccountRequest>): Generator<any, void, any> {
  try {
    const { email, token } = action.payload;
    
    const { data } = yield call([apolloClient, 'mutate'], {
      mutation: CONFIRM_ACCOUNT,
      variables: { email, token },
    });

    if (data.confirmAccount.errors && data.confirmAccount.errors.length > 0) {
      const errorMessage = data.confirmAccount.errors[0].message;
      yield put(actions.confirmAccountFailure(errorMessage));
      return;
    }

    yield put(actions.confirmAccountSuccess());
  } catch (error: any) {
    yield put(actions.confirmAccountFailure(error.message || 'Account confirmation failed'));
  }
}

function* setPasswordSaga(action: ReturnType<typeof actions.setPasswordRequest>): Generator<any, void, any> {
  try {
    const { email, token, password } = action.payload;
    
    const { data } = yield call([apolloClient, 'mutate'], {
      mutation: SET_PASSWORD,
      variables: { email, token, password },
    });

    if (data.setPassword.errors && data.setPassword.errors.length > 0) {
      const errorMessage = data.setPassword.errors[0].message;
      yield put(actions.setPasswordFailure(errorMessage));
      return;
    }

    yield put(actions.setPasswordSuccess());
  } catch (error: any) {
    yield put(actions.setPasswordFailure(error.message || 'Password reset failed'));
  }
}

export default function* authSaga() {
  yield takeLatest(types.AUTH_LOGIN_REQUEST, loginSaga);
  yield takeLatest(types.AUTH_SIGNUP_REQUEST, signupSaga);
  yield takeLatest(types.AUTH_PASSWORD_RESET_REQUEST, passwordResetSaga);
  yield takeLatest(types.AUTH_CONFIRM_ACCOUNT_REQUEST, confirmAccountSaga);
  yield takeLatest(types.AUTH_SET_PASSWORD_REQUEST, setPasswordSaga);
}
