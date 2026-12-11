/** The pages of Design system → Foundations, in menu order. */
export const FOUNDATIONS: { id: string; label: string; desc: string; keys: string }[] = [
  { id: "color", label: "Colour", desc: "What each colour is for, in light and dark.", keys: "color colour palette purple brand background text border status error success dark mode hex" },
  { id: "typography", label: "Typography", desc: "Euclid Circular B: text styles, sizes and weights.", keys: "font type text size heading body label weight euclid typeface" },
  { id: "spacing", label: "Spacing", desc: "The only gaps and sizes ACKO allows.", keys: "space gap padding margin grid layout breakpoint width border" },
  { id: "radius", label: "Radius", desc: "How round each corner should be.", keys: "corner rounded round pill border radius" },
  { id: "elevation", label: "Elevation", desc: "Shadows, layers and focus rings.", keys: "shadow depth layer z-index focus ring raised" },
  { id: "motion", label: "Motion", desc: "How fast things move, and how they ease.", keys: "animation transition duration easing speed move" },
  { id: "icons", label: "Icons", desc: "Search every icon and copy its name.", keys: "icon symbol glyph arrow pictogram" },
  { id: "tokens", label: "All tokens", desc: "Every token in one searchable list.", keys: "token variable css var name value list" },
];
