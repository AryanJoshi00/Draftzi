// Makes a clickable div or card work from the keyboard too
export const pressable = (onPress) => ({
  role: "button",
  tabIndex: 0,
  onClick: onPress,
  onKeyDown: (e) => {
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      onPress(e);
    }
  },
});
