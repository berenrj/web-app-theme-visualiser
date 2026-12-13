import getHexFromColourName from "./getHexFromColour";

export default function createThemeData(theme) {
  const getColourData = (value, prefix) => {
    const [colour, shade] = value.split("-");

    const formattedUtilityClass = theme.uiType === "tailwind" ? `${prefix}-${value}` : `${value.replace("-", ".")}`;

    return {
      colourRef: formattedUtilityClass,
      hex: getHexFromColourName(
        theme.uiType,
        colour,
        Number(shade)
      )
    };
  };

  return {
    uiType: theme.uiType,

    primaryBg: getColourData(theme.bg.primary, "bg"),
    secondaryBg: getColourData(theme.bg.secondary, "bg"),
    tertiaryBg: getColourData(theme.bg.tertiary, "bg"),
    quaternaryBg: getColourData(theme.bg.quaternary, "bg"),

    headingTextColour: getColourData(theme.text.heading, "text"),
    contentTextColour: getColourData(theme.text.content, "text"),
    linkTextColour: getColourData(theme.text.link, "text")
  };
}