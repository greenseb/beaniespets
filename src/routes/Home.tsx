// import birthdayImage from "../assets/birthday.png";
import { Outlet } from "react-router-dom";

import * as Styled from "../App.style";

function App() {
  return (
    <>
      <Styled.AppWrapper>
        <Styled.TextWrapper>
          <Styled.NormalHeading>Beanies Pets</Styled.NormalHeading>
        </Styled.TextWrapper>
      </Styled.AppWrapper>
      <Outlet />
    </>
  );
}

export default App;
