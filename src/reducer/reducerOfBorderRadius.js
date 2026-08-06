export const CHANGE_BORDER_RADIUS = "CHANGE_BORDER_RADIUS"
export const CHANGE_BORDER_RADIUS_ALL = "CHANGE_BORDER_RADIUS_ALL"

export const initStoreOfBorderRadius = {
    topLeft: 0,
    topRight: 0,
    bottomRight: 0,
    bottomLeft: 0,
    allSide: 0
}
  
export const reducerOfBorderRadius = (state = initStoreOfBorderRadius, action) => {
    switch(action.type) {
        case CHANGE_BORDER_RADIUS: return { ...state, [action.payload.key]: action.payload.value }
        case CHANGE_BORDER_RADIUS_ALL: return Object.fromEntries(Object.entries(initStoreOfBorderRadius).map(([key, value]) => [key, action.payload.value]))
        default: return state
    }
}