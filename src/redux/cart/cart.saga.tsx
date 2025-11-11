import { all } from 'redux-saga/effects';

// Cart operations are handled synchronously in the reducer
// This saga file is prepared for future async operations like syncing with backend

export default function* cartSaga() {
  yield all([
    // Future async cart operations will go here
  ]);
}
