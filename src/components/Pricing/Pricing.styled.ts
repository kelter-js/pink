import styled from "styled-components";

export const Container = styled("section")`
  position: relative;

  align-items: center;
  padding-top: 83px;
  padding-bottom: 52px;
  height: 459px;
  z-index: 51;
  border-bottom: 1px solid var(--color-grey-400);

  & .background-pattern-pricing {
    position: absolute;
    top: -48px;
    left: 0px;
    height: 506px;
    width: 100%;
    z-index: 50;
  }
`;

const DEFAULT_TARIF_WIDTH_SHIFT = 254;

export const TariffContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "selectedTariffIndex",
})<{ selectedTariffIndex: number }>`
  position: relative;
  display: flex;
  z-index: 50;
  margin-left: ${({ selectedTariffIndex }) =>
    `-${DEFAULT_TARIF_WIDTH_SHIFT * selectedTariffIndex}px`};
  margin-bottom: 48px;
  overflow: hidden;
  transition: margin 0.3s ease-out;

  & .tariff-slider {
    position: relative;
    z-index: 50;
  }
`;

export const TariffItem = styled("div")`
  display: flex;
  flex-direction: column;
  min-width: 276px;
`;

export const TariffTitleContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isHit",
})<{ isHit?: boolean }>`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 94px;
  background-color: var(--color-dark-blue);
  border-right: 2px solid var(--color-grey-200);

  & .ribbon-text {
    position: absolute;
    top: 13px;
    left: 13px;
    font-family: "Open Sans", sans-serif;
    font-weight: 400;
    font-size: 14px;

    line-height: 30px;
    text-align: center;
    color: var(--white);
    rotate: -45deg;
  }

  & .ribbon {
    position: absolute;
    top: 0px;
    left: -2px;
    height: 74px;
    width: 74px;
  }

  & .tariff-title {
    font-family: "Open Sans", sans-serif;
    font-weight: 700;
    font-size: 16px;

    line-height: 30px;
    text-align: center;
    text-transform: uppercase;
    color: var(--white);
  }

  & .tariff-price {
    font-family: "Open Sans", sans-serif;
    font-weight: 300;
    font-size: 18px;

    line-height: 30px;
    text-align: center;
    text-transform: uppercase;
    color: var(--white);
  }
`;

export const TariffSection = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "isLast",
})<{ isLast?: boolean }>`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 19px 16px 20px;

  border-top: 2px solid var(--color-grey-400);
  border-right: 2px solid var(--color-grey-400);
  border-bottom: ${({ isLast }) =>
    isLast ? "2px solid var(--color-grey-400)" : "none"};
  border-radius: 1px 0 0 0;
  height: 59px;

  & .tariff-section-text {
    font-family: "Open Sans", sans-serif;
    font-weight: 400;
    font-size: 14px;

    line-height: 30px;
    text-transform: uppercase;
    color: var(--color-dark-blue);
  }

  & .tariff-icon {
    height: 27px;
    width: 31px;
  }
`;

export const SliderContainer = styled("div")`
  display: flex;
  justify-content: center;
  align-items: center;
`;
