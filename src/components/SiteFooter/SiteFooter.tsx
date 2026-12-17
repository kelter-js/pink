import { Typography } from "../common/Typography";
import * as S from "./SiteFooter.styled";

export const SiteFooter = () => {
  return (
    <S.Container aria-label="Подвал сайта">
      <img src="/icons/logo-blue-tablet.svg" className="footer-logo" />

      <S.SocialsContainer>
        <S.SocialItem>
          <img src="/icons/twitter.svg" className="social-icon" />
        </S.SocialItem>
        <S.SocialItem>
          <img src="/icons/facebook.svg" className="social-icon" />
        </S.SocialItem>
        <S.SocialItem>
          <img src="/icons/youtube.svg" className="social-icon" />
        </S.SocialItem>
      </S.SocialsContainer>

      <S.CreditsContainer>
        <Typography className="credits-title">Разработано</Typography>
        <img src="/icons/html-academy.svg" className="credits-logo" />
      </S.CreditsContainer>
    </S.Container>
  );
};
