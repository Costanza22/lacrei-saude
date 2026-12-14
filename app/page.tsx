"use client";

import styled from "styled-components";
import { theme } from "@/styles/theme";

const Title = styled.h1`
  color: ${theme.colors.primaryDark};
  font-size: ${theme.typography.fontSize.headlineXl};
  font-weight: ${theme.typography.fontWeight.bold};
  line-height: ${theme.typography.lineHeight.heading};
  text-align: center;
`;

export default function Home() {
  return (
    <main>
      <Title>Boas-vindas à Lacrei Saúde!</Title>
    </main>
  );
}