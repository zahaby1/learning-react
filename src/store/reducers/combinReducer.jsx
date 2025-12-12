
import { combineReducers } from "redux";
import languageReducer from "./language.reducer";
import loaderReducer from "./loader.reducer";

const rootReducer = combineReducers({
    language: languageReducer,   // state.lang
    loader: loaderReducer,   // state.loader
});

export default rootReducer;
