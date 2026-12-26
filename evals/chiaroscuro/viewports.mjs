export const DESKTOP = { width: 1512, height: 860 };
export const PHONE = { width: 390, height: 844 };

// Every way a brief's screen is looked at. A brief is light only unless it asks for dark as well.
export const views = ({ colorSchemes = ["light"] }) => colorSchemes.flatMap((colorScheme) => [
  { name: colorScheme === "dark" ? "desktop-dark" : "desktop", viewport: DESKTOP, colorScheme, touch: false },
  { name: colorScheme === "dark" ? "phone-dark" : "phone", viewport: PHONE, colorScheme, touch: true },
]);
