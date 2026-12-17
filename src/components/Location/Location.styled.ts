import styled from "styled-components";

export const Container = styled("section")`
  position: relative;
  height: 200px;
  width: 100%;
  background-color: var(--white);
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 95px;
    left: 50%;
    height: 36px;
    width: 36px;
    transform: translate(-50%, 0);
    display: block;
    border-radius: 50%;
    background-color: var(--white);
  }

  &::after {
    content: "";
    position: absolute;
    top: 105px;
    left: 50%;
    height: 16px;
    width: 16px;
    transform: translate(-50%, 0);
    display: block;
    border-radius: 50%;
    background-color: var(--color-pink);
  }

  & .pattern-img {
    position: absolute;
    top: -80px;
    left: 50%;
    transform: translate(-50%, 0);

    height: 123px;
    width: 1200px;
  }

  & .map-img {
    height: 200px;
    width: 100%;
    object-fit: cover;
    object-position: center;
  }
`;
