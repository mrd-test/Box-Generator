import { useState } from "react";


const PannelItem = ({
    title,
    children
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const handleOpen = () => setIsOpen(!isOpen)

    return (
        <div className="pannel-item">
            <button onClick={ handleOpen } className="pannel-item__button">
                { title }
            </button>
            <div className={ `pannel-item__options${isOpen ? " pannel-item__options_open" : ""}` }>
                { children }
            </div>
        </div>
    )
}

export default PannelItem;