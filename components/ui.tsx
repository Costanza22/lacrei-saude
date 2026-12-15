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
