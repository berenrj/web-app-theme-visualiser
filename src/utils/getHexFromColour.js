import colourMap from './colourMap'

export default function getHexFromColourName(uiType, colourName, sliderValue) {
    // uiType is either 'tailwind' or 'chakra'
    // will return a hex colour string from the given colour from either the tailwind or chakra colour map, and slider value (50 - 950)
    return colourMap[uiType][colourName][sliderValue];
}