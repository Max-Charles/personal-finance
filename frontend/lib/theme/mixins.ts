import { css } from "styled-components";

const surfaceBase = css`
  background: ${({ theme }) => theme.colors.surface};
  border: ${({ theme }) => theme.effects.border ?? "none"};
  backdrop-filter: ${({ theme }) => theme.effects.backdropFilter ?? "none"};
  -webkit-backdrop-filter: ${({ theme }) =>
    theme.effects.backdropFilter ?? "none"};
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export const raisedSurface = css`
  ${surfaceBase}
  border-radius: ${({ theme }) => theme.radius.lg}px;
  box-shadow: ${({ theme }) => theme.shadows.raised};
`;

export const raisedSurfaceSm = css`
  ${surfaceBase}
  box-shadow: ${({ theme }) => theme.shadows.raisedSm};
`;

export const insetSurface = css`
  ${surfaceBase}
  border-radius: ${({ theme }) => theme.radius.pill}px;
  box-shadow: ${({ theme }) => theme.shadows.inset};
`;

export const pressedSurface = css`
  box-shadow: ${({ theme }) => theme.shadows.pressed};
`;