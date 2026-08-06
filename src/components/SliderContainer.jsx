import Slider from "./Slider";
import { useContext } from "react";
import { AppContext } from "../App";

import { 
    CHANGE_COLOR
} from "../reducer/reducerOfColors"

import { 
    CHANGE_BORDER_RADIUS, 
    CHANGE_BORDER_RADIUS_ALL
} from "../reducer/reducerOfBorderRadius"

import { 
    CHANGE_BOX_SHADOW
} from "../reducer/reducerOfBoxShadow"


const SliderContainer = ({
    property,
    options,
    title
}) => {
    const { state, dispatch } = useContext(AppContext)

    const handleChange = ({ target: { name: key, value } }) => {
        let type = '???'

        if(title === 'backgroundColor') {
            type = CHANGE_COLOR
        } else if(title === 'boxShadow') {
            type = CHANGE_BOX_SHADOW
        } else if(title === 'borderRadius') {
            type = property !== 'allSide' ? CHANGE_BORDER_RADIUS : CHANGE_BORDER_RADIUS_ALL
        }

        dispatch({ type, payload: { key, value } })
    }
    
    return (
        <div className="slider-container">
            <div className="slider-container__info">
                <span className="slider-container__property">
                    { property }
                </span>
                <span className="slider-container__value">
                    { state[title][property] }
                </span>
            </div>
            <Slider
                value={ state[title][property] }
                name={ property }
                onChange={ handleChange }
                options={ options } />
        </div>
    )
}

export default SliderContainer;