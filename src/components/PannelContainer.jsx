import PannelItem from "./PannelItem";
import SliderContainer from "./SliderContainer";


const pannelItems = {
    borderRadius: [
        {
            property: 'topLeft',
            options: { min: 0, max: 50 }
        },
        {
            property: 'topRight',
            options: { min: 0, max: 50 }
        },
        {
            property: 'bottomRight',
            options: { min: 0, max: 50 }
        },
        {
            property: 'bottomLeft',
            options: { min: 0, max: 50 }
        },
        {
            property: 'allSide',
            options: { min: 0, max: 50 }
        },
    ],
    backgroundColor: [
        {
            property: 'red',
            options: { min: 0, max: 255 }
        },
        {
            property: 'green',
            options: { min: 0, max: 255 }
        },
        {
            property: 'blue',
            options: { min: 0, max: 255 }
        },
        {
            property: 'alpha',
            options: { min: 0, max: 1, step: 0.01 }
        }
    ],
    boxShadow: [
        {
            property: 'x',
            options: { min: 0, max: 50 }
        },
        {
            property: 'y',
            options: { min: 0, max: 50 }
        },
        {
            property: 'blur',
            options: { min: 0, max: 50 }
        },
        {
            property: 'spread',
            options: { min: 0, max: 50 }
        },
        {
            property: 'alpha',
            options: { min: 0, max: 1, step: 0.01 }
        },
    ]
}

const PannelContainer = () => {
    return (
        <div className="pannel-container">
            {
                Object.entries(pannelItems)
                      .map(([title, items]) => {
                        return (
                            <PannelItem
                                key={ title }
                                title={ title }>
                                {
                                    items.map(({ property, options }) => {
                                        return (
                                            <SliderContainer
                                                key={ `${title}-${property}` }
                                                property={ property }
                                                options={ options }
                                                title={ title } />
                                        )
                                    })
                                }
                            </PannelItem>
                        )
                      })
            }
        </div>
    )
}

export default PannelContainer;