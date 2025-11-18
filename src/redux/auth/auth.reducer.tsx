import * as types from './auth.types';

const initialState: types.AuthState = {
  user: null,
  token: localStorage.getItem('auth_token'),
  refreshToken: localStorage.getItem('refresh_token'),
  csrfToken: localStorage.getItem('csrf_token'),
  loading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem('auth_token'),
  requiresConfirmation: false,
};

const authReducer = (state = initialState, action: any): types.AuthState => {
  switch (action.type) {
    case types.AUTH_LOGIN_REQUEST:
    case types.AUTH_SIGNUP_REQUEST:
    case types.AUTH_PASSWORD_RESET_REQUEST:
    case types.AUTH_CONFIRM_ACCOUNT_REQUEST:
    case types.AUTH_SET_PASSWORD_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case types.AUTH_LOGIN_SUCCESS:
      localStorage.setItem('auth_token', action.payload.token);
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        isAuthenticated: true,
        requiresConfirmation: false,
        error: null,
      };

    case types.AUTH_SIGNUP_SUCCESS:
      const hasToken = !!action.payload.token;
      if (hasToken) {
        localStorage.setItem('auth_token', action.payload.token);
      }
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        isAuthenticated: hasToken,
        requiresConfirmation: !hasToken,
        error: null,
      };

    case types.AUTH_LOGIN_FAILURE:
    case types.AUTH_SIGNUP_FAILURE:
    case types.AUTH_PASSWORD_RESET_FAILURE:
    case types.AUTH_CONFIRM_ACCOUNT_FAILURE:
    case types.AUTH_SET_PASSWORD_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case types.AUTH_PASSWORD_RESET_SUCCESS:
    case types.AUTH_CONFIRM_ACCOUNT_SUCCESS:
    case types.AUTH_SET_PASSWORD_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
      };

    case types.AUTH_LOGOUT:
      localStorage.removeItem('auth_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('csrf_token');
      return {
        ...state,
        user: null,
        token: null,
        refreshToken: null,
        csrfToken: null,
        isAuthenticated: false,
        requiresConfirmation: false,
      };

    default:
      return state;
  }
};

export default authReducer;
