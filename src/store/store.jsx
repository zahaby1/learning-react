
import {createStore} from 'redux'

import rootReducer from './reducers/combinReducer';

const store= createStore(rootReducer)

export default store;

