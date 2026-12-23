import "styled-components";
import type { AppTheme } from "./lib/theme/types";

declare module "styled-components" {
  // Extends styled-components' empty DefaultTheme with our tokens.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type -- module augmentation
  export interface DefaultTheme extends AppTheme {}
}