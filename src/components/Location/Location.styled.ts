import styled from "styled-components";

export const Container = styled("section")`
  position: relative;
  height: 200px;
  width: 100%;
  background-color: var(--white);
  overflow: hidden;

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
