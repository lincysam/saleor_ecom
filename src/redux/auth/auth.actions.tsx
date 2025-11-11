import * as types from './auth.types';

export const loginRequest = (payload: types.LoginPayload) => ({
  type: types.AUTH_LOGIN_REQUEST,
  payload,
});

export const loginSuccess = (user: types.User, token: string) => ({
  type: types.AUTH_LOGIN_SUCCESS,
  payload: { user, token },
});

export const loginFailure = (error: string) => ({
  type: types.AUTH_LOGIN_FAILURE,
  payload: error,
});

export const signupRequest = (payload: types.SignupPayload) => ({
  type: types.AUTH_SIGNUP_REQUEST,
  payload,
});

export const signupSuccess = (user: types.User, token: string) => ({
  type: types.AUTH_SIGNUP_SUCCESS,
  payload: { user, token },
});

export const signupFailure = (error: string) => ({
  type: types.AUTH_SIGNUP_FAILURE,
  payload: error,
});

export const logout = () => ({
  type: types.AUTH_LOGOUT,
});

export const passwordResetRequest = (email: string) => ({
  type: types.AUTH_PASSWORD_RESET_REQUEST,
  payload: email,
});

export const passwordResetSuccess = () => ({
  type: types.AUTH_PASSWORD_RESET_SUCCESS,
});

export const passwordResetFailure = (error: string) => ({
  type: types.AUTH_PASSWORD_RESET_FAILURE,
  payload: error,
});
