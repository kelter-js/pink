import styled from "styled-components";

import { device } from "../../helpers";

export const FieldsetHeaderContainer = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "customPosition",
})<{ customPosition?: number }>`
  display: flex;
  justify-content: center;
  align-items: center;

  & .fieldset-header {
    font-family: var(--font-family);
    font-weight: 700;
    font-size: 17px;

    line-height: 16px;
    text-transform: uppercase;
    color: var(--teal);
    white-space: nowrap;
  }

  @media ${device.tablet} {
    display: block;
  }

  @media ${device.tablet} and ${device.maxTablet} {
    margin-top: 18px;
  }

  @media ${device.desktop} {
    margin-top: ${({ customPosition }) =>
      customPosition ? `${customPosition}px` : "13px"};
  }
`;

export const FieldsetHeaderFiller = styled("div")`
  height: 1px;
  width: 100%;
  margin-left: 15px;
  background-color: var(--teal);

  @media ${device.tablet} {
    display: none;
  }
`;

export const RadioLabel = styled("label").withConfig({
  shouldForwardProp: (prop) => prop !== "isChecked",
})<{ isChecked: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 42px;
  padding-left: 61px;

  font-family: var(--font-family);
  font-weight: 700;
  font-size: 17px;

  line-height: 18px;
  color: var(--black);

  &::before {
    content: "";
    position: absolute;
    top: 0px;
    left: 0px;
    width: 42px;
    height: 41px;
    border: 2px solid var(--dark-grey);
    border-radius: 50%;
    box-sizing: border-box;
  }

  &:hover::before {
    border: 2px solid var(--teal);
  }

  &:active::before {
    border: 2px solid var(--dim-grey);
  }

  &::after {
    content: "";
    position: absolute;
    top: 12px;
    left: 12px;
    display: ${({ isChecked }) => (isChecked ? "block" : "none")};
    height: 17px;
    width: 17px;
    background-color: var(--teal);
    border-radius: 50%;
  }
`;

export const CheckboxLabel = styled("label").withConfig({
  shouldForwardProp: (prop) => prop !== "isChecked",
})<{ isChecked: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  min-height: 18px;
  padding-left: 27px;
  font-family: var(--font-family);
  font-weight: 400;
  font-size: 15px;
  cursor: pointer;

  line-height: 20px;
  color: var(--black);

  &::before {
    content: "";
    position: absolute;
    top: 0px;
    left: 0px;
    width: 18px;
    height: 18px;
    background-color: var(--white);
    border-radius: 4px;

    box-sizing: border-box;
  }

  &::after {
    content: "";
    position: absolute;
    top: 4.5px;
    left: 5.25px;
    display: ${({ isChecked }) => (isChecked ? "block" : "none")};
    height: 9px;
    width: 9px;
    background-image: url("data:image/svg+xml,%3Csvg width='9' height='9' viewBox='0 0 9 9' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M2.54009 8.38571L0 5.625V5.25V4.5C0 4.5307 0 4.4693 0 4.5C0 4.33887 5.21801e-05 4.125 5.21801e-05 4.125V3.375L2.53302 5.81711C2.61985 5.90817 2.76121 5.90711 2.84804 5.81605L8.25005 0V1.55454V2.25C8.25005 2.625 8.25005 2.625 8.25005 2.625L3.6063 7.59057L3.60731 7.59162L2.85511 8.38465C2.76827 8.4757 2.62692 8.4757 2.54009 8.38571Z' fill='%23161C35' /%3E%3C/svg%3E");
  }

  @media ${device.tablet} and ${device.maxTablet} {
    white-space: nowrap;
    padding-left: 36px;
    min-height: 24px;

    font-size: 20px;

    &::before {
      width: 24px;
      height: 24px;
    }

    &::after {
      top: 3px;
      left: 3px;
      height: 17px;
      width: 18px;
      background-image: url("data:image/svg+xml,%3Csvg width='18' height='17' viewBox='0 0 18 17' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M7.38679 14.1809L4 10.5V10V9C4 8.95907 4 9.04093 4 9C4 8.78516 4.00007 8.5 4.00007 8.5V7.5L7.37736 10.7561C7.49314 10.8776 7.68161 10.8761 7.79738 10.7547L15.0001 3V5.07271V6C15.0001 6.5 15.0001 6.5 15.0001 6.5L8.80839 13.1208L8.80974 13.1222L7.80681 14.1795C7.69103 14.3009 7.50256 14.3009 7.38679 14.1809Z' fill='%23161C35'/%3E%3C/svg%3E%0A");
    }
  }
`;

export const TextFieldTitle = styled("p")`
  padding-bottom: 7px;
`;

export const RadioContainer = styled("div")`
  display: flex;
  align-items: center;
  min-height: 19px;
  cursor: pointer;

  &:hover {
    opacity: 0.6;
  }

  &:active {
    opacity: 0.3;
  }

  &:last-of-type {
    margin-bottom: 0px;
  }

  @media ${device.tablet} {
    margin-bottom: 0;
  }
`;

export const TextFieldContainer = styled("div")`
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  min-height: 70px;
  width: 100%;
  margin-bottom: 22px;

  @media ${device.tablet} {
    min-height: 52px;
    margin-bottom: 24px;
  }

  &:last-of-type {
    margin-bottom: 0px;
  }
`;

export const TextAreaContainer = styled("div")`
  border: 2px solid var(--dark-grey);

  & textarea {
    display: block;

    min-height: 142px;
    width: 100%;
    padding: 17px;
    border: none;
    outline: none;
    font-family: var(--font-family);
    font-weight: 400;
    font-size: 17px;

    line-height: 18px;
    color: var(--black);
  }
`;

export const TextFieldLabel = styled("label").withConfig({
  shouldForwardProp: (prop) => prop !== "hasIcon",
})<{ hasIcon: boolean }>`
  position: relative;
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  min-height: 70px;
  width: 100%;

  font-family: var(--font-family);
  font-weight: 700;
  font-size: 17px;

  line-height: 18px;
  color: var(--black);

  & input {
    min-height: 52px;
    width: 100%;
    border: none;
    padding: 0;
    padding-right: ${({ hasIcon }) => (hasIcon ? "42px" : "0px")};
    border-bottom: 2px solid var(--black);
    outline: none;

    &::placeholder {
      opacity: 0.3;
      font-family: var(--font-family);
      font-weight: 400;
      font-size: 17px;

      line-height: 18px;
      color: #000;
    }
  }

  &:hover input {
    border-bottom: 2px solid var(--teal);
  }

  & svg {
    opacity: 0.2;
  }

  &:hover svg {
    color: var(--teal);
    opacity: 1;
  }

  @media ${device.tablet} {
    flex-direction: row;
    align-items: center;
    gap: 24px;
    min-height: 52px;

    & input {
      padding-left: 16px;
    }
  }
`;

export const Button = styled("button")`
  height: 50px;
  width: 100%;

  font-family: var(--font-family);
  font-weight: 700;

  text-transform: uppercase;
  text-align: center;
  cursor: pointer;
  background-color: var(--basic-yellow);
`;

export const ButtonExpand = styled("button")`
  position: relative;

  height: 62px;
  width: 100%;
  padding-top: 22.5px;
  padding-bottom: 21.5px;
  padding-left: 23px;

  border-radius: 10px;
  background: var(--basic-yellow);
  cursor: pointer;
  text-align: start;

  &::before {
    content: "";
    display: block;
    position: absolute;
    top: 24.5px;
    right: 16px;
    border: 7px solid transparent;
    border-left: 10px solid var(--basic-blue-light);
  }

  @media ${device.tablet} {
    height: 80px;

    &::before {
      top: 33px;
      right: 35px;
    }
  }

  @media ${device.tablet} and ${device.maxTablet} {
    left: 50%;
    transform: translate(-50%, 0);
    max-width: 616px;
  }

  @media ${device.desktop} {
    width: 275px;
    padding-left: 33px;
    border-radius: 20px;
    font-size: 24px;
    line-height: 24px;
  }
`;

export const Badge = styled("div")<{
  textSize: string;
  isEmpty?: boolean;
  minimalistic?: boolean;
}>`
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: ${({ textSize }) => (textSize === "medium" ? "57.3px" : "33px")};
    left: 50%;
    transform: translate(-50%, 0);
    display: ${({ minimalistic }) => (minimalistic ? "none" : "block")};
    background-color: ${({ isEmpty }) =>
      isEmpty ? "var(--special-grey)" : "var(--white)"};
    height: 1px;
    width: 30px;
    opacity: 0.3;
  }

  & .level {
    position: absolute;
    top: ${({ textSize }) => (textSize === "medium" ? "19px" : "9px")};
    left: 50%;
    transform: translate(-50%, 0);
    font-family: var(--font-family);
    font-weight: 700;
    font-size: ${({ textSize }) => (textSize === "medium" ? "38px" : "24px")};

    line-height: 24px;
    color: ${({ isEmpty }) => (isEmpty ? "var(--basic-blue)" : "var(--white)")};
  }

  & .level-desc {
    position: absolute;
    top: ${({ textSize }) => (textSize === "medium" ? "64px" : "35px")};

    left: 50%;
    transform: translate(-50%, 0);
    font-family: var(--font-family);
    font-weight: 400;
    font-size: ${({ textSize }) => (textSize === "medium" ? "18px" : "14px")};

    line-height: 14px;
    color: ${({ isEmpty }) => (isEmpty ? "var(--basic-blue)" : "var(--white)")};
  }
`;
