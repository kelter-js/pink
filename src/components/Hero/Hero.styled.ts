import styled from "styled-components";

export const Container = styled("section")`
  display: flex;
  flex-direction: column;
`;

export const Promo = styled("div")`
  position: relative;
  height: 396px;
  padding: 29px 20px;

  & .hero-title {
    display: block;
    text-align: center;
    font-family: "Open Sans", sans-serif;
    font-weight: 300;
    font-size: 24px;

    line-height: 29px;
    text-align: center;
    color: var(--white);
  }

  & .hero-phone-hand {
    position: absolute;
    left: 0px;
    bottom: 0px;
    height: 286px;
    width: 320px;
    object-fit: cover;
    object-position: center;
  }

  & .screen-intro {
    position: absolute;
    left: 104px;
    bottom: 56px;
    height: 199px;
    width: 112px;
    object-fit: cover;
    object-position: center;
  }

  & .menu-bg-img {
    position: absolute;
    top: -76px;
    left: 0;
    width: 320px;
    height: 462px;
    object-fit: cover;
    object-position: center;
    z-index: -1;
  }
`;

export const InstallationGuide = styled("div")`
  display: flex;
  flex-direction: column;
  height: 271px;
  padding: 28px 20px 38px 20px;
  background-color: var(--grey);

  & .download-store-icon {
    height: 56px;
    width: 47px;
  }

  & .installation-guide-text {
    font-family: "Open Sans", sans-serif;
    font-weight: 300;
    font-size: 14px;

    line-height: 24px;
    text-align: center;
    color: var(--white);
  }
`;

export const InstallApplicationButton = styled("button")`
  border: 3px solid var(--white);
  border-radius: 29px;
  width: 280px;
  height: 55px;
  margin-bottom: 32px;

  font-family: "Open Sans", sans-serif;
  font-weight: 700;
  font-size: 18px;

  line-height: 18px;
  text-align: center;
  color: var(--white);
`;

export const InstallationMethodsContainer = styled("div")`
  display: flex;
  gap: 35px;
  justify-content: center;
  margin-bottom: 28px;
`;
