import { Typography } from "../common/Typography";
import { FEATURES_LIST } from "./constants";
import * as S from "./Features.styled";

export const Features = () => {
  return (
    <S.MainContainer aria-label="Преимущества">
      <S.TitleContainer>
        <Typography className="features-title" variant="h3">
          Устали от серости мегаполиса?
        </Typography>
        <Typography className="features-title" variant="h3">
          Нам есть, что вам предложить!
        </Typography>
      </S.TitleContainer>

      <S.FeaturesListContainer>
        <img
          src="/image/decor-grey-background.png"
          alt="Background Pattern"
          className="background-pattern"
        />
        <S.FeaturesList>
          {FEATURES_LIST.map(({ id, title, text }) => (
            <S.FeatureItem key={id}>
              <Typography className="feature-item-title" variant="h4">
                {title}
              </Typography>
              <Typography className="feature-item-text">{text}</Typography>
            </S.FeatureItem>
          ))}
        </S.FeaturesList>
      </S.FeaturesListContainer>

      <img src="/image/iphone-frame.png" className="feature-iphone-frame" />
      <img src="/image/screen-3.png" className="feature-iphone-frame-picture" />
    </S.MainContainer>
  );
};
