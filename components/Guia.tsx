"use client";

import styled from "styled-components";

const Guia = styled.main`
  padding-block: 2rem 4rem;
  overflow-wrap: anywhere;
  .duas, .blocos { display: grid; gap: 1.5rem; margin-block: 2rem; }
  .duas { align-items: center; gap: clamp(2rem,5vw,5rem); }
  @media(min-width: 48rem) {
    .duas { grid-template-columns: 6fr 5fr; }
    .blocos { grid-template-columns: repeat(3,1fr); }
  }
  h1 { color: #014c37; margin-block: 1rem; }
  .texto { max-width: 65ch; margin: 2rem auto; font-size: 1.125rem; }
  .texto h2 { font-size: 1.5rem; margin-top: 2rem; }
  .destaque, article { border-radius: 1.25rem; padding: clamp(1.25rem,3vw,3rem); background: #e3f6ef; }
  .destaque { margin-block: 1.5rem; font-size: 1.125rem; }
  article:nth-child(2) { background: #f4eeff; }
  article:nth-child(3) { background: #fff5df; }
  article h2 { margin-block: 1rem; font-size: 1.5rem; }
  img { display: block; width: 100%; height: auto; max-width: 28rem; margin: auto; }
  p { margin-block: 1rem; max-width: 65ch; }
  a { font-weight: 700; }
  kbd { background: white; border: 1px solid #526d65; padding: .1rem .4rem; border-radius: .3rem; }
  .trilha { padding-left: 1.5rem; max-width: 48rem; }
  li { padding: 1rem; border-bottom: 1px solid #b5ddd1; }
  li::marker { color: #007756; font-weight: 800; }
`;

export default Guia;
