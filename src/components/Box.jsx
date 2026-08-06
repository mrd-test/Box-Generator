import { useContext } from "react";
import { AppContext } from "../App";



const Box = () => {
    const { 
        state: { backgroundColor: { red, green, blue, alpha: alphaColor } }, 
        state: { borderRadius: { topLeft, topRight, bottomLeft, bottomRight } }, 
        state: { boxShadow: { x, y, blur, spread, alpha } } 
    } = useContext(AppContext);

    const style = {
        backgroundColor: `rgba(${red}, ${green}, ${blue}, ${alphaColor})`,
        borderRadius: `${topLeft}px ${topRight}px ${bottomRight}px ${bottomLeft}px`,
        boxShadow: `${x}px ${y}px ${blur}px ${spread}px rgba(0, 0, 0, ${alpha})`
    }
    
    return (
        <div 
            style={style} c
            className="box"></div>
    )
}

export default Box;