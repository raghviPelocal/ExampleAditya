// import {configureStore} from '@reduxjs/toolkit';
// import rootReducer from './rootReducer';
// import {createEpicMiddleware} from 'redux-observable';
// import {rootEpic} from './rootEpic';

// const epicMiddleware = createEpicMiddleware();

// const store = configureStore({
//   reducer: rootReducer,
//   middleware: gdm => gdm({serializableCheck: false}).concat([epicMiddleware]),
// });

// epicMiddleware.run(rootEpic);
// export default store;



import { configureStore } from '@reduxjs/toolkit';
import { createEpicMiddleware } from 'redux-observable';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage'; // Import AsyncStorage
import rootReducer from './rootReducer';
import { rootEpic } from './rootEpic';

// Persist Config
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['reducerRpAdhaarDetails'], // Persist only Aadhaar reducer
};

// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Create Epic Middleware
const epicMiddleware = createEpicMiddleware();

// Configure Store with Persisted Reducer
const store = configureStore({
  reducer: persistedReducer, // Use persisted reducer
  middleware: (gdm) => gdm({ serializableCheck: false }).concat([epicMiddleware]),
});

// Run Epics
epicMiddleware.run(rootEpic);

// Persistor for persisting state
export const persistor = persistStore(store);

export default store;
