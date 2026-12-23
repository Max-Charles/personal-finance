"use client";

import styled, { css } from "styled-components";

type TextVariant = "title" | "body" | "muted" | "accent";

const variantStyles = {
  title: css`
    font-size: 1.5rem;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.textPrimary};
  `,
  body: css`
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.textPrimary};
  `,
  muted: css`
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  `,
  accent: css`
    font-size: 0.8rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.accent};
  `,
};

export const Text = styled.p<{ $variant?: TextVariant }>`
  margin: 0;
  line-height: 1.5;
  ${({ $variant = "body" }) => variantStyles[$variant]}
`;

export const Heading = styled.h1<{ $variant?: TextVariant }>`
  margin: 0;
  line-height: 1.3;
  ${({ $variant = "title" }) => variantStyles[$variant]}
`;