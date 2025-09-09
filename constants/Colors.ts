/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

// portfolio-friendly palette
const tintColorLight = "#0b6e9a"; // steel blue
const accentCoral = "#e35b4f"; // warm coral
const tintColorDark = accentCoral;

export const Colors = {
  light: {
    text: "#0f1724",
    background: "#f7fafc",
    tint: tintColorLight,
    icon: "#556270",
    tabIconDefault: "#556270",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    background: "#0f1112",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
};
