import styled from "styled-components";

export const Container = styled("section")`
  display: flex;
  flex-direction: column;
  padding: 50px 39px 22px 40px;
  background-color: var(--white);

  & .contact-title {
    font-family: "Open Sans", sans-serif;
    font-weight: 300;
    font-size: 24px;

    line-height: 29px;
    text-align: center;
    color: var(--color-dark-blue);
    margin-bottom: 45px;
  }
`;

export const ContactUnit = styled("div").withConfig({
  shouldForwardProp: (prop) => prop !== "marginBottom",
})<{ marginBottom: number }>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 13px;
  margin-bottom: ${({ marginBottom }) => `${marginBottom}px`};

  & .contact-method {
    height: 13px;
    font-family: "Open Sans", sans-serif;
    font-weight: 700;
    font-size: 18px;
    text-align: center;
    color: var(--color-dark-blue);
  }

  & .contact-data {
    font-family: "Open Sans", sans-serif;
    font-weight: 300;
    font-size: 24px;
    text-align: center;
    color: var(--color-pink);
  }
`;
