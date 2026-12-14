const emerald = {
  40: "#4FB494",
  50: "#29A480",
  60: "#018762",
  70: "#007756",
  80: "#014C37",
} as const;

export const theme = {
  colors: {
    primary: emerald[60],
    primaryHover: emerald[70],
    primaryDark: emerald[80],
    white: "#FFFFFF",
  },

  typography: {
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      base: "1rem",
      xl: "1.125rem",
      headlineSm: "1.5rem",
      headlineBase: "2rem",
      headlineLg: "2.5rem",
      headlineXl: "3rem",
    },

    fontWeight: {
      regular: 400,
      semibold: 600,
      bold: 700,
    },

    lineHeight: {
      heading: 1.2,
      text: 1.5,
    },
  },
} as const;