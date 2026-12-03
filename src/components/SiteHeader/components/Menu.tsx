import { useNavigate } from "react-router-dom";
import { MENU_ITEMS } from "./constants";
import * as S from "./Menu.styled";

export const Menu = () => {
  const navigate = useNavigate();

  return (
    <S.Container>
      {MENU_ITEMS.map(({ id, url, title }) => (
        <S.ListItem
          key={id}
          onClick={() => {
            if (url) {
              navigate(url);
            }
          }}
        >
          {title}
        </S.ListItem>
      ))}
    </S.Container>
  );
};
