import styled from "styled-components";

export const ReviewsContainer = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 50;
  background-color: var(--white);
`;

export const ReviewsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  padding: 50px 20px 57px 20px;
  max-height: 364px;
  min-height: 364px;

  & .reviews-text {
    font-family: "Open Sans", sans-serif;
    font-weight: 400;
    font-size: 14px;
    margin-bottom: 44px;
    height: 160px;
    min-height: 160px;

    line-height: 30px;
    text-align: center;
    color: var(--color-dark-blue);
  }
`;

export const ReviewsTitle = styled.h2`
  font-family: "Open Sans", sans-serif;
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 31px;
  height: 13px;

  line-height: 30px;
  text-align: center;
  color: var(--black);
`;
