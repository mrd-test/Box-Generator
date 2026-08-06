const Slider = ({
    value,
    onChange,
    name,
    options
}) => {
    const { min, max, step = 1 } = options;
    
    return (
        <div className="slider-block">
            <input
                type="range"
                className="slider"
                value={ value }
                onChange={ onChange }
                min={ min }
                max={ max }
                name={ name }
                step={ step } />
        </div>
    )
}

export default Slider;