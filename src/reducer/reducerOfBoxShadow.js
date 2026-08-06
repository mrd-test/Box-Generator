export const CHANGE_BOX_SHADOW = "CHANGE_BOX_SHADOW"

export const initStoreOfBoxShadow = {
    x: 0,
    y: 0,
    blur: 0,
    spread: 0,
    alpha: 1,
}
  
export const reducerOfBoxShadow = (state = initStoreOfBoxShadow, action) => {
    switch(action.type) {
        case CHANGE_BOX_SHADOW: return { ...state, [action.payload.key]: action.payload.value }
        default: return state
    }
}