import { useState } from "react";

import { REVIEWS } from "./constants";
import { Typography } from "../common/Typography";
import * as S from "./Reviews.styled";
import { Slider } from "../common/Slider";

export const Reviews = () => {
  const [selectedReview, setSelectedReview] = useState(0);

  const currentSlide = REVIEWS[selectedReview];

  return (
    <S.ReviewsContainer aria-label="Отзывы">
      <S.ReviewsWrapper>
        <S.ReviewsTitle>{currentSlide.title}</S.ReviewsTitle>
        <Typography className="reviews-text">{currentSlide.text}</Typography>

        <Slider
          items={REVIEWS}
          selectedItem={selectedReview}
          onClick={setSelectedReview}
        />
      </S.ReviewsWrapper>
    </S.ReviewsContainer>
  );
};
