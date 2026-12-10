import { useState } from "react";

import { REVIEWS } from "./constants";
import { Typography } from "../common/Typography";
import * as S from "./Reviews.styled";

export const Reviews = () => {
  const [selectedReview, setSelectedReview] = useState(0);

  const currentSlide = REVIEWS[selectedReview];

  return (
    <S.ReviewsContainer aria-label="Отзывы">
      <S.ReviewsWrapper>
        <S.ReviewsTitle>{currentSlide.title}</S.ReviewsTitle>
        <Typography className="reviews-text">{currentSlide.text}</Typography>

        <S.SliderContainer>
          {REVIEWS.map((_, index) => (
            <S.SliderPoint
              key={index}
              $isSelected={selectedReview === index}
              onClick={() => setSelectedReview(index)}
            />
          ))}
        </S.SliderContainer>
      </S.ReviewsWrapper>
    </S.ReviewsContainer>
  );
};
