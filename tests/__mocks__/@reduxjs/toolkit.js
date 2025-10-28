// Mock Redux Toolkit
module.exports = {
  createSlice: jest.fn((config) => ({
    name: config.name,
    reducer: jest.fn(),
    actions: {},
    caseReducers: {},
  })),
  createAsyncThunk: jest.fn((type, payloadCreator) => {
    const thunk = jest.fn((...args) => (dispatch) => {
      return payloadCreator(...args).then((result) => {
        dispatch({ type: `${type}/fulfilled`, payload: result });
        return result;
      });
    });
    thunk.fulfilled = { type: `${type}/fulfilled` };
    thunk.pending = { type: `${type}/pending` };
    thunk.rejected = { type: `${type}/rejected` };
    return thunk;
  }),
  configureStore: jest.fn((config) => ({
    getState: jest.fn(() => ({})),
    dispatch: jest.fn(),
    subscribe: jest.fn(),
    replaceReducer: jest.fn(),
  })),
};
