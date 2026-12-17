import styled from "styled-components";

export const Container = styled("footer")`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 284px;
  width: 100%;
  justify-content: center;
  padding: 40px 74px 40px 74px;
  gap: 38px;
  background-color: var(--white);

  & .footer-logo {
    height: 40px;
    width: 145px;
  }
`;

export const SocialsContainer = styled("ul")`
  display: flex;
  gap: 8px;
`;

export const SocialItem = styled("li")`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 51px;
  width: 51px;
  border-radius: 50%;
  border: 3px solid var(--color-dark-blue-opacity-01);
  cursor: pointer;

  & .social-icon {
    height: 18px;
    width: 18px;
  }
`;

export const CreditsContainer = styled("div")`
  display: flex;
  align-items: center;
  gap: 15px;
  cursor: pointer;

  & .credits-title {
    font-family: "Open Sans", sans-serif;
    font-weight: 400;
    font-size: 14px;

    line-height: 18px;
    color: var(--color-dark-blue);
  }

  & .credits-logo {
    height: 34px;
    width: 27px;
  }
`;
