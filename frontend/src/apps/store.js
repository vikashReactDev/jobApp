import { combineReducers, configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import { persistReducer, persistStore } from "redux-persist";
import Sessionstorage from "redux-persist/lib/storage/session";

import authReducer from "../features/auths/authSlice";
import jobReducer from "../features/jobs/jobSlice";
import applicationReducer from "../features/appliactions/applicationSlice";
import postJObReducer from "../features/Postjobs/postjobSlice";
import applicantsReducer from "../features/applicants/applicantsSlice";
import myjobReducer from "../features/Viewjobs/myjobSlice";
import rootSaga from "./rootSaga";

const sagaMiddleware = createSagaMiddleware();

/* 🔐 Persist config */
const persistConfig = {
  key: "root",
  storage: Sessionstorage,
 
};

const rootReducer = combineReducers({
  auth: authReducer,
  jobs: jobReducer,
  application:applicationReducer,
  postjob:postJObReducer,
  applicants:applicantsReducer,
  myjob:myjobReducer,
  
  
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: false, // 🔥 IMPORTANT
    }).concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);

export const persistor = persistStore(store);
