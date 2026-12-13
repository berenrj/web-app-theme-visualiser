import { useState } from 'react'
import Banner from './components/sections/Banner';
import ControlsContainer from './components/sections/ControlsContainer';
import Visualiser from './components/sections/Visualiser';
import colourMap from './utils/colourMap';

const defaultTheme = {
  uiType: "tailwind",
  bg: {
    primary: "gray-800", // Main Background
    secondary: "gray-700", // Banner Background
    tertiary: "gray-600", // Article Background
    quaternary: "gray-500" // Sidebar/Buttons Background
  },
  text: {
    heading: "gray-50", // Heading Text
    content: "gray-100", // Content Text
    link: "gray-100" // Sidebar/Buttons Text
  }
}

export default function App() {
  const [theme, setTheme] = useState(defaultTheme);

  // Handles updating state of overall UI palette (tailwind/chakra),
  // and resets colour selection to gray if not present in the toggled palette
  function handleUiTypeChange(uiType) {
    setTheme(prevTheme => {
      const convertColours = (group) => {
        return Object.fromEntries(
          Object.entries(group).map(([key, value]) => {
            const [colour, shade] = value.split("-");

            const validColour = colourMap[uiType][colour] ? colour : "gray"

            return [key, `${validColour}-${shade}`];
          })
        );
      }

      return {
        ...prevTheme,
        uiType,
        bg: convertColours(prevTheme.bg),
        text: convertColours(prevTheme.text)
      };
    });
  }

  // Handles updating state of colours
  function handleThemeChange(themeGroup, themeKey, colourValue) {
    setTheme(prevTheme => ({
      ...prevTheme,
      [themeGroup]: {
        ...prevTheme[themeGroup],
        [themeKey]: colourValue
      }
    }));
  }

  return (
    <>
    <Banner />

    <main className="
    mx-auto mt-0 lg:mt-3
    flex flex-col-reverse lg:flex-row
    max-w-[1360px]
    lg:h-auto
    h-[calc(100vh-40px)]
    lg:min-h-[500px]
    overflow-hidden
    ">

      <ControlsContainer 
        theme={theme} 
        onChange={handleThemeChange} 
        onUiTypeChange={handleUiTypeChange}
      />

      <Visualiser theme={theme} />

    </main>
    </> 
  )
}
