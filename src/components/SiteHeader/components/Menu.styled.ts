import styled from "styled-components";

export const Container = styled("ul")`
  width: 100%;
  display: flex;
  flex-direction: column;
`;

export const ListItem = styled("li")`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 63px;
  width: 100%;
  box-shadow:
    0 1px 0 0 var(--black),
    inset 0 1px 0 0 rgba(255, 255, 255, 0.15);
  background: var(--color-dark-blue);
  cursor: pointer;

  font-family: "Open Sans", sans-serif;
  font-weight: 700;
  font-size: 18px;

  line-height: 32px;
  text-transform: uppercase;
  color: var(--white);
`;
