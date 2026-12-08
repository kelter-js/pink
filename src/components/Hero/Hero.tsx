import { Typography } from "../common/Typography";
import { Icon } from "../Icon";
import * as S from "./Hero.styled";

export const Hero = () => {
  return (
    <S.Container>
      <S.Promo aria-label="Промо-блок">
        <Typography className="hero-title">
          Взгляните на жизнь иначе!
        </Typography>
        <img src="/image/back-mobile.jpg" className="menu-bg-img" />
        <img src="/image/phone-mobile.png" className="hero-phone-hand" />
        <img src="/image/screen-intro-mobile.jpg" className="screen-intro" />
      </S.Promo>

      <S.InstallationGuide>
        <S.InstallApplicationButton>
          Скачать приложение
        </S.InstallApplicationButton>

        <S.InstallationMethodsContainer>
          <Icon
            iconPath="/icons/store-apple.svg"
            className="download-store-icon"
          />
          <Icon
            iconPath="/icons/store-android.svg"
            className="download-store-icon"
          />
          <Icon
            iconPath="/icons/store-microsoft.svg"
            className="download-store-icon"
          />
        </S.InstallationMethodsContainer>

        <Typography className="installation-guide-text">
          Доступно для iPhone, iPad, Android,
          <br /> Windows Phone, OS X, Windows 8
        </Typography>
      </S.InstallationGuide>
    </S.Container>
  );
};
