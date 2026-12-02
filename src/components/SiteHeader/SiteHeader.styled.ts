import styled from "styled-components";

export const Container = styled("header")`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 21px 20px;
  background-color: var(--menu-color);

  & .menu-btn {
    display: flex;
    justify-content: center;
    height: 24px;
    width: 50px;
  }

  & .menu-bg-img {
    position: absolute;
    top: 0;
    left: 0;
    width: 320px;
    height: 462px;
    object-fit: cover;
    object-position: center;
    z-index: -1;
  }
`;
