import { css } from "styled-components";

const neuSurfaceBase = css`
  background: ${({ theme }) => theme.colors.surface};
  border: ${({ theme }) => theme.effects.border ?? "none"};
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const raisedSurface = css`
  ${neuSurfaceBase}
  border-radius: ${({ theme }) => theme.radius.lg}px;
  box-shadow: ${({ theme }) => theme.shadows.raised};
`;

export const raisedSurfaceSm = css`
  ${neuSurfaceBase}
  box-shadow: ${({ theme }) => theme.shadows.raisedSm};
`;

export const insetSurface = css`
  ${neuSurfaceBase}
  border-radius: ${({ theme }) => theme.radius.pill}px;
  box-shadow: ${({ theme }) => theme.shadows.inset};
`;

export const pressedSurface = css`
  box-shadow: ${({ theme }) => theme.shadows.pressed};
`;