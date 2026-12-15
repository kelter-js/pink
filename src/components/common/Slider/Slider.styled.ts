import styled from "styled-components";

export const SliderPoint = styled("div").withConfig({
  shouldForwardProp: (prop) => !prop.startsWith("$"),
})<{ $isSelected: boolean }>`
  position: relative;
  width: 20px;
  height: 20px;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    height: 6px;
    width: 6px;
    border-radius: 50%;
    background-color: ${({ $isSelected }) =>
      $isSelected ? "var(--white)" : "var(--color-dark-blue)"};
    outline: ${({ $isSelected }) =>
      $isSelected ? "3px solid var(--color-dark-blue)" : "none"};
  }
`;

export const SliderContainer = styled.div`
  position: relative;
  display: flex;
  gap: 19px;
  margin: 0 auto;

  z-index: 50;
`;
