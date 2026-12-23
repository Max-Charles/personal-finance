"use client";

import {
  useEffect,
  useId,
  useRef,
  type FormEvent,
  type ReactNode,
} from "react";
import styled from "styled-components";
import { Heading } from "@/components/atoms/Text/Text";
import { raisedSurface } from "@/lib/theme/mixins";

export type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Buttons shown at the bottom, e.g. Cancel and Save. */
  actions?: ReactNode;
  /** When set, the dialog content is a form and `type="submit"` actions submit it. */
  onSubmit?: () => void;
};

const StyledDialog = styled.dialog`
  ${raisedSurface}
  width: min(480px, calc(100vw - ${({ theme }) => theme.spacing.lg}px));
  max-height: calc(100vh - ${({ theme }) => theme.spacing.xl * 2}px);
  padding: 0;
  border-radius: ${({ theme }) => theme.radius.md}px;

  &::backdrop {
    background: rgba(0, 0, 0, 0.35);
  }
`;

const Inner = styled.div`
  padding: ${({ theme }) => theme.spacing.lg}px;
`;

const Title = styled(Heading)`
  font-size: 1.15rem;
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md}px;
  margin-top: ${({ theme }) => theme.spacing.md}px;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.sm}px;
  margin-top: ${({ theme }) => theme.spacing.lg}px;
`;

export function Dialog({
  open,
  onClose,
  title,
  children,
  actions,
  onSubmit,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const content = (
    <>
      <Title id={titleId} as="h2">
        {title}
      </Title>
      <Body>{children}</Body>
      {actions ? <Actions>{actions}</Actions> : null}
    </>
  );

  return (
    <StyledDialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {onSubmit ? (
        <Inner
          as="form"
          noValidate
          onSubmit={(event: FormEvent) => {
            event.preventDefault();
            onSubmit();
          }}
        >
          {content}
        </Inner>
      ) : (
        <Inner>{content}</Inner>
      )}
    </StyledDialog>
  );
}
