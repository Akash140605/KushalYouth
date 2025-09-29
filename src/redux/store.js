// store.js
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice"; // ✅ Make sure authSlice.js has default export
import quizDetailReducer from "./quizSlice"; // ✅ quizSlice.js has default export
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage"; // ✅ localStorage for web

// Persist Config
const persistConfig = {
  key: "root",
  version: 1,
  storage,
  whitelist: ["auth"], // ✅ Only persist auth slice
};

// Combine Reducers
const rootReducer = combineReducers({
  auth: authReducer,
  quizDetail: quizDetailReducer,
});

// Wrap with persistReducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

// Configure Store
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoreActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
  devTools: process.env.NODE_ENV !== "production",
});

// Persistor
export const persistor = persistStore(store);

// ✅ Helper function to reset persisted state on logout
export const resetStore = () => {
  persistor.purge(); // Clears localStorage
};
