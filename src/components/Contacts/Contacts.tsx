import { Typography } from "../common/Typography";
import * as S from "./Contacts.styled";

export const Contacts = () => {
  return (
    <S.Container aria-label="Контакты">
      <Typography className="contact-title">
        Остались вопросы?
        <br /> Свяжитесь с нами!
      </Typography>

      <S.ContactUnit marginBottom={31}>
        <Typography className="contact-method">Звоните:</Typography>
        <Typography className="contact-data">+7 (812) 555-66-66</Typography>
      </S.ContactUnit>

      <S.ContactUnit marginBottom={35}>
        <Typography className="contact-method">Пишите:</Typography>
        <Typography className="contact-data">mail@htmlacademy.ru</Typography>
      </S.ContactUnit>

      <S.ContactUnit marginBottom={0}>
        <Typography className="contact-method">Приезжайте в гости:</Typography>
        <Typography className="contact-data">
          ул. Большая Конюшенная, 19/8
        </Typography>
      </S.ContactUnit>
    </S.Container>
  );
};
