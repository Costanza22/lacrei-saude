"use client";

import styled from "styled-components";

const Title = styled.h1`
  color: ${({ theme }) => theme.colors.primaryDark};
  font-size: ${({ theme }) => theme.typography.fontSize.headlineXl};
  font-weight: ${({ theme }) => theme.typography.fontWeight.bold};
  line-height: ${({ theme }) => theme.typography.lineHeight.heading};
  text-align: center;
`;

export default function Home() {
  return (
    <main>
      <Title>Boas-vindas à Lacrei Saúde!</Title>
    </main>
  );
}