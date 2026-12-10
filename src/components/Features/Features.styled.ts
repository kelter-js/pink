import styled from "styled-components";

export const MainContainer = styled("section")`
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: var(--color-grey-200);

  & .feature-iphone-frame {
    position: absolute;
    left: 50%;
    bottom: -37px;
    height: 320px;
    width: 157px;
    transform: translateX(-50%);
    z-index: 9;
  }

  & .feature-iphone-frame-picture {
    position: absolute;
    left: 50%;
    bottom: 0px;
    height: 245px;
    width: 136px;
    transform: translateX(-50%);
    z-index: 9;
  }
`;

export const TitleContainer = styled("div")`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  height: 250px;
  width: 100%;
  padding: 46px 20px 70px 20px;
  background-color: var(--white);
  z-index: 0;

  & .features-title {
    font-family: "Open Sans", sans-serif;
    font-weight: 300;
    font-size: 24px;

    line-height: 29px;
    text-align: center;
    color: var(--color-dark-blue);
  }
`;

export const FeaturesListContainer = styled("div")`
  position: relative;
  min-height: 824px;
  padding: 53px 20px 0px 20px;
  z-index: 9;

  & .background-pattern {
    position: absolute;
    top: -82px;
    left: 0px;
    object-fit: cover;
    object-position: center;
    z-index: -1;
  }
`;

export const FeaturesList = styled("ul")`
  display: flex;
  flex-direction: column;
  gap: 43px;
`;

export const FeatureItem = styled("li")`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;

  & .feature-item-title {
    font-family: "Open Sans", sans-serif;
    font-weight: 700;
    font-size: 18px;

    line-height: 24px;
    text-align: center;
    color: var(--black);
  }

  & .feature-item-text {
    font-family: "Open Sans", sans-serif;
    font-weight: 400;
    font-size: 14px;

    line-height: 24px;
    text-align: center;
    color: var(--color-dark-blue);
  }
`;
