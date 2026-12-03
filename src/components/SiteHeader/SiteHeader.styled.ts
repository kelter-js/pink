import styled from "styled-components";

export const Container = styled("header").withConfig({
  shouldForwardProp: (prop) => prop !== "isOpen",
})<{ isOpen: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;

  background-color: var(--menu-color);
  background-color: ${({ isOpen }) =>
    isOpen ? "var(--color-dark-blue)" : "var(--menu-color)"};

  & .menu-btn {
    display: flex;
    justify-content: center;
    height: 24px;
    width: 50px;
  }

  & .menu-bg-img {
    position: absolute;
    top: 0;
    top: ${({ isOpen }) => (isOpen ? "318px" : "0px")};
    left: 0;
    width: 320px;
    height: 462px;
    object-fit: cover;
    object-position: center;
    z-index: -1;
  }
`;

export const HeaderData = styled("div")`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 21px 20px;
  height: 66px;
`;
