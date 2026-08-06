export const CHANGE_COLOR = "COLOR_CHANGE"

export const initStoreOfColors = {
    red: 0,
    green: 0,
    blue: 0,
    alpha: 1
}
  
export const reducerOfColors = (state = initStoreOfColors, action) => {
    switch(action.type) {
        case CHANGE_COLOR: return { ...state, [action.payload.key]: action.payload.value }
        default: return state
    }
}
