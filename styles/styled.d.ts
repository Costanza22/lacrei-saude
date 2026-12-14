import "styled-components";
import type { theme } from "./theme";

type ThemeType = typeof theme;

declare module "styled-components" {
  export interface DefaultTheme {
    colors: ThemeType["colors"];
    typography: ThemeType["typography"];
  }
}