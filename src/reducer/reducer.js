import { 
    reducerOfColors,
    initStoreOfColors
} from "./reducerOfColors"

import { 
    reducerOfBorderRadius,
    initStoreOfBorderRadius
} from "./reducerOfBorderRadius"

import { 
    reducerOfBoxShadow,
    initStoreOfBoxShadow
} from "./reducerOfBoxShadow"

export const initStore = {
    boxShadow: initStoreOfBoxShadow,
    backgroundColor: initStoreOfColors,
    borderRadius: initStoreOfBorderRadius,
}

export const reducer = (state, action) => { 
    return {
        boxShadow: reducerOfBoxShadow(state.boxShadow, action),
        backgroundColor: reducerOfColors(state.backgroundColor, action),
        borderRadius: reducerOfBorderRadius(state.borderRadius, action)
    }
}