
const initialState = {
    lang: 'en',
}

const languageReducer = ( state = initialState, action) => {
    switch (action.type) { 
        case "changeLanguage":
            return {
                ...state,
                lang: action.payload
            }
        default:    
            return state;
    } 
}

export default languageReducer;


