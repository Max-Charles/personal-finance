"use client";

import styled from "styled-components";
import { Button } from "@/components/atoms/Button/Button";
import { IconButton } from "@/components/atoms/IconButton/IconButton";
import { Input } from "@/components/atoms/Input/Input";
import { Heading, Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { ProgressBar } from "@/components/molecules/ProgressBar/ProgressBar";
import { useThemeMode } from "@/components/providers/ThemeProvider";
import type { ThemeMode } from "@/lib/theme";

const Page = styled.main`
  min-height: 100vh;
  padding: ${({ theme }) => theme.spacing.xl}px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xl}px;
  background-color: ${({ theme }) => theme.colors.background};
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.md}px;
  justify-content: center;
  align-items: center;
`;

const IconRow = styled(Row)`
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg}px;
  width: 100%;
  max-width: 720px;
`;

const SearchWrap = styled.div`
  width: 100%;
  max-width: 420px;
  position: relative;

  &::before {
    content: "⌕";
    position: absolute;
    left: ${({ theme }) => theme.spacing.md}px;
    top: 50%;
    transform: translateY(-50%);
    color: ${({ theme }) => theme.colors.accent};
    font-size: 1.1rem;
    pointer-events: none;
    line-height: 1;
  }

  input {
    padding-left: ${({ theme }) => theme.spacing.xl + 8}px;
  }
`;

const InsetField = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs}px;
`;

const ThemeToggle = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm}px;
  justify-content: center;
`;

/** Temporary showcase — remove or replace when real pages land. */
export function ThemePlayground() {
  const { mode, setMode } = useThemeMode();

  return (
    <Page>
      <SearchWrap>
        <Input placeholder="Search" aria-label="Search" />
      </SearchWrap>

      <IconRow>
        {[
          { label: "Add", glyph: "+" },
          { label: "Play", glyph: "▶" },
          { label: "Pause", glyph: "❚❚" },
          { label: "Home", glyph: "⌂" },
          { label: "Settings", glyph: "⚙" },
          { label: "Calendar", glyph: "▦" },
        ].map(({ label, glyph }) => (
          <IconButton key={label} aria-label={label}>
            {glyph}
          </IconButton>
        ))}
      </IconRow>

      <Grid>
        <Card>
          <Text $variant="accent">Lorem ipsum</Text>
          <Text $variant="muted">
            Soft grey surface with dual shadows — same colour as the page.
          </Text>
          <ProgressBar label="Downloading" value={40} />
          <Button $accent>Confirm</Button>
        </Card>

        <Card>
          <Heading $variant="title" style={{ fontSize: "1.05rem" }}>
            Subscribe
          </Heading>
          <InsetField>
            <Text $variant="muted" style={{ fontSize: "0.75rem" }}>
              Email
            </Text>
            <Input type="email" placeholder="name@email.com" />
          </InsetField>
          <Button>Button in card</Button>
        </Card>
      </Grid>

      <ThemeToggle>
        {(
          [
            { mode: "neumorphism" as const, label: "Neumorphism" },
            { mode: "darkNeumorphism" as const, label: "Dark neumorphism" },
          ] satisfies { mode: ThemeMode; label: string }[]
        ).map(({ mode: themeMode, label }) => (
          <Button
            key={themeMode}
            onClick={() => setMode(themeMode)}
            disabled={mode === themeMode}
            aria-pressed={mode === themeMode}
          >
            {label}
          </Button>
        ))}
      </ThemeToggle>
    </Page>
  );
}