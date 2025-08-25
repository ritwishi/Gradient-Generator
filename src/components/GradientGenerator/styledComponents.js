// Style your elements here
import styled from 'styled-components'

export const GradientGeneratorMainBgContainer = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 50px;
  background-image: ${props =>
    `linear-gradient(to ${props.directionProp}, ${props.firstColorValue}, ${props.secondColorValue})`};
`
export const GradientGeneratorContentBgContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const GradientGeneratorTitle = styled.h1`
  text-align: center;
  color: #ededed;
  font-family: 'Roboto';
  font-size: 20px;
  @media screen and (min-width: 768px) {
    font-size: 45px;
  }
`
export const GradientGeneratorDirectionTitle = styled.p`
  text-align: center;
  color: #ededed;
  font-family: 'Roboto';
  font-weight: 400;
  @media screen and (min-width: 768px) {
    font-size: 30px;
  }
`
export const DirectionUnorderedList = styled.ul`
  padding-left: 0;
  list-style-type: none;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
`
export const ColorInputTextContainer = styled.div`
  width: 300px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  @media screen and (max-width: 767px) {
    width: 200px;
  }
`
export const ColorInputDetails = styled.div`
  width: 100px;
  @media screen and (max-width: 767px) {
    width: 75px;
  }
`
export const ColorHexCode = styled.p`
  color: #ededed;
  font-family: 'Roboto';
  font-weight: 400;
  text-align: center;
  @media screen and (min-width: 768px) {
    font-size: 20px;
  }
`
export const ColorInput = styled.input`
  width: 100%;
  height: 50px;
  background-color: transparent;
  border: none;
  cursor: pointer;
  outline: none;
  @media screen and (max-width: 767px) {
    height: 35px;
  }
`
export const GenerateButton = styled.button`
  background-color: #00c9b7;
  border-width: 0;
  border-radius: 6px;
  color: #1e293b;
  font-family: 'Roboto';
  font-weight: 500;
  margin-top: 30px;
  padding: 10px;
  width: 100px;
  cursor: pointer;
  outline: none;
  @media screen and (min-width: 768px) {
    font-size: 22px;
    width: 200px;
  }
`
