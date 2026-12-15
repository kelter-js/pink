import { useState } from "react";
import { Typography } from "../common/Typography";
import { TARIFFICATION_DATA, DEFAULT_TARIFF_INDEX } from "./constants";
import * as S from "./Pricing.styled";
import { Slider } from "../common/Slider";

export const Pricing = () => {
  const [selectedTariff, setSelectedTariff] = useState(DEFAULT_TARIFF_INDEX);

  return (
    <S.Container aria-label="Тарифы">
      <img
        src="/image/decor-grey-background.png"
        alt="Background Pattern"
        height={506}
        width="100%"
        className="background-pattern-pricing"
      />

      <S.TariffContainer selectedTariffIndex={selectedTariff}>
        {TARIFFICATION_DATA.map(
          ({ id, title, price, pinkFilter, comments, smiles, isHit }) => (
            <S.TariffItem key={id}>
              <S.TariffTitleContainer>
                {isHit && (
                  <img className="ribbon" src="/icons/hit-ribbon.svg" />
                )}
                {isHit && <Typography className="ribbon-text">ХИТ</Typography>}
                <Typography className="tariff-title">{title}</Typography>
                <Typography className="tariff-price">{price} USD</Typography>
              </S.TariffTitleContainer>

              <S.TariffSection>
                <Typography className="tariff-section-text">
                  Розовый фильтр
                </Typography>
                <img
                  className="tariff-icon"
                  src={`/icons/price-${pinkFilter ? "yes" : "no"}.svg`}
                />
              </S.TariffSection>
              <S.TariffSection>
                <Typography className="tariff-section-text">
                  Смайлики
                </Typography>
                <img
                  className="tariff-icon"
                  src={`/icons/price-${smiles ? "yes" : "no"}.svg`}
                />
              </S.TariffSection>
              <S.TariffSection isLast>
                <Typography className="tariff-section-text">
                  Комментарии
                </Typography>
                <img
                  className="tariff-icon"
                  src={`/icons/price-${comments ? "yes" : "no"}.svg`}
                />
              </S.TariffSection>
            </S.TariffItem>
          ),
        )}
      </S.TariffContainer>

      <S.SliderContainer>
        <Slider
          items={TARIFFICATION_DATA}
          selectedItem={selectedTariff}
          onClick={setSelectedTariff}
          className="tariff-slider"
        />
      </S.SliderContainer>
    </S.Container>
  );
};
