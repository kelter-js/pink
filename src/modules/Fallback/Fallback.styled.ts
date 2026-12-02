import styled from "styled-components";

import { device } from "../../helpers";

export const MainContainer = styled("main").withConfig({
  shouldForwardProp: (prop) =>
    prop !== "isMenuOpen" && prop !== "backgroundColor",
})<{ isMenuOpen?: boolean; backgroundColor?: string }>`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  & .fallback-footer {
    position: relative;
    bottom: 0px;
  }

  @media ${device.mobile} and ${device.maxMobile} {
    background-color: var(--basic-blue);
  }

  @media ${device.tablet} {
    background-color: ${({ backgroundColor }) =>
      backgroundColor ?? "var(--main-color)"};
    z-index: 0;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    position: ${({ isMenuOpen }) => (isMenuOpen ? "static" : "relative")};
    padding-top: 40px;
  }
`;

export const Container = styled("section")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex-grow: 1;
  padding: 70px 25px 95px;
  text-align: center;
  background-color: var(--icon-bg);
  border-bottom-left-radius: 35px;
  border-bottom-right-radius: 35px;
  z-index: 0;

  & .error-code {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 96px;
    line-height: 96px;
    background: linear-gradient(
      180deg,
      var(--special-orange) 0%,
      var(--basic-yellow) 100%
    );
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    color: transparent;
  }

  & .fallback-title {
    margin-top: 12px;
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 24px;

    line-height: 24px;
    color: var(--white);
  }

  & .fallback-text {
    margin-top: 20px;
    max-width: 270px;
    font-family: var(--font-family);
    font-weight: 300;
    font-size: 16px;

    line-height: 22px;
    color: var(--white);
    opacity: 0.7;
  }

  @media ${device.tablet} {
    & .error-code {
      font-size: 160px;
      line-height: 160px;
    }

    & .fallback-title {
      font-size: 45px;
      line-height: 45px;
    }

    & .fallback-text {
      margin-top: 40px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    padding: 100px 75px 140px;

    & .fallback-text {
      max-width: 430px;
      font-size: 28px;

      line-height: 33px;
    }
  }

  @media ${device.desktop} {
    padding: 100px 60px 140px;

    & .fallback-title {
      margin-top: 18px;
    }

    & .fallback-text {
      max-width: 425px;
      font-size: 21px;

      line-height: 25px;
    }
  }
`;

export const HomeButton = styled("button")`
  position: relative;
  display: flex;
  align-items: center;
  height: 62px;
  width: 270px;
  margin-top: 45px;
  padding: 0 46px 0 23px;

  border-radius: 10px;
  background: var(--basic-yellow);
  cursor: pointer;
  text-align: start;

  font-family: var(--font-family);
  font-weight: 700;
  font-size: 18px;

  line-height: 18px;
  text-transform: uppercase;
  color: var(--basic-blue-light);

  &::before {
    content: "";
    display: block;
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    border: 7px solid transparent;
    border-left: 10px solid var(--basic-blue-light);
  }

  @media ${device.tablet} {
    height: 80px;
    width: 324px;
    margin-top: 60px;
    padding-left: 33px;
    border-radius: 20px;
    font-size: 24px;

    line-height: 24px;

    &::before {
      right: 35px;
    }
  }
`;
