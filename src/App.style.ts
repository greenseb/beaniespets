import { styled } from "styled-components";

export const AppWrapper = styled.div`
  background: linear-gradient(to bottom, #ff724f, #feb47b);
  width: 100vw;
  height: auto;
  overflow-y: auto;
  scroll-behavior: smooth;
  display: flex;
  flex-direction: column;
  margin-bottom: 40px;

  /* WebKit Browsers (Chrome, Safari including iOS) */
  &::-webkit-scrollbar {
    width: 12px;
  }

  &::-webkit-scrollbar-track {
    background: pink;
  }

  &::-webkit-scrollbar-thumb {
    background: pink;
    border-radius: 6px;
    border: 3px solid black;
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: pink;
  }

  /* Firefox support (for completeness) */
  scrollbar-color: pink;
  scrollbar-width: thin;

  /* Force momentum scrolling on iOS */
  -webkit-overflow-scrolling: touch;
`;

export const ImageWrapper = styled.div`
  width: 100%;
  height: 15vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const TextWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin: 60px auto;
`;

export const BigHeading = styled.h1`
  color: white;
  text-align: center;
  font-size: 1.75rem;
  font-family: Arial, sans-serif;
  margin: 0.5rem 0;
`;
export const NormalHeading = styled.h2`
  color: white;
  text-align: center;
  font-size: 1rem;
  font-family: Arial, sans-serif;
  margin: 0.5rem 0;
`;
export const SmallHeading = styled.h3`
  color: white;
  text-align: center;
  font-size: 0.75rem;
  font-family: Arial, sans-serif;
  margin: 0.5rem 0;
`;
