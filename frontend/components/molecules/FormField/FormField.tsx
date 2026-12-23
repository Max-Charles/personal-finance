"use client";

import type { ReactNode } from "react";
import styled from "styled-components";
import { Label } from "@/components/atoms/Label/Label";

export type FormFieldProps = {
  /** Id of the control inside, used to link the label. */
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs}px;
  min-width: 0;
`;

const Message = styled.span<{ $error?: boolean }>`
  font-size: 0.75rem;
  color: ${({ theme, $error }) =>
    $error ? theme.colors.negative : theme.colors.textSecondary};
`;

export function FormField({ id, label, hint, error, children }: FormFieldProps) {
  return (
    <Field>
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <Message $error id={`${id}-message`} role="alert">
          {error}
        </Message>
      ) : hint ? (
        <Message id={`${id}-message`}>{hint}</Message>
      ) : null}
    </Field>
  );
}
