"use client";

import Link from "next/link";
import styled, { css } from "styled-components";

const action = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: .65rem;
  min-height: 3rem;
  padding: .65rem 1.25rem;
  border-radius: .5rem;
  background: ${({theme}) => theme.colors.primaryHover};
  color: white;
  font-weight: 700;
  text-decoration: none;
  box-shadow: 0 3px 7px #014c3721;
  &:hover { background: ${({theme}) => theme.colors.primaryDark}; }
  &:active { background: ${({theme}) => theme.colors.primaryDark}; }
`;

export const Action = styled(Link)`${action}`;
export const Button = styled.button`${action}`;
export const Quiet = styled.button`
  color: ${({theme}) => theme.colors.primaryHover};
  min-height: 44px;
  text-decoration: underline;
  text-underline-offset: .25em;
  font-weight: 700;
`;

export const Dialogo = styled.dialog`
  width: min(92%, 28rem);
  max-height: 90dvh;
  padding: clamp(1rem, 4vw, 2rem);
  color: ${({theme}) => theme.colors.primaryDark};
  border: 1px solid ${({theme}) => theme.colors.primaryHover};
  border-radius: 1rem;
  overflow-wrap: anywhere;
  &::backdrop { background: #002c22aa; }
  h2 { font-size: ${({theme}) => theme.typography.fontSize.headlineSm}; }
`;
