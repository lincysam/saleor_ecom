import * as types from './auth.types';

const initialState: types.AuthState = {
  user: null,
  token: localStorage.getItem('token'),
  loading: false,
  error: null,
  isAuthenticated: !!localStorage.getItem('token'),
};

const authReducer = (state = initialState, action: any): types.AuthState => {
  switch (action.type) {
    case types.AUTH_LOGIN_REQUEST:
    case types.AUTH_SIGNUP_REQUEST:
    case types.AUTH_PASSWORD_RESET_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case types.AUTH_LOGIN_SUCCESS:
    case types.AUTH_SIGNUP_SUCCESS:
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        isAuthenticated: true,
        error: null,
      };

    case types.AUTH_LOGIN_FAILURE:
    case types.AUTH_SIGNUP_FAILURE:
    case types.AUTH_PASSWORD_RESET_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case types.AUTH_PASSWORD_RESET_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
      };

    case types.AUTH_LOGOUT:
      localStorage.removeItem('token');
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
      };

    default:
      return state;
  }
};

export default authReducer;
