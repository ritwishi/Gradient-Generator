// Style your elements here
import styled from 'styled-components'

export const GradientListItemDirection = styled.li`
  border-radius: 6px;
  background-color: #ededed;
  padding: 10px;
  width: 130px;
  margin-left: 10px;
  margin-right: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  @media screen and (max-width: 767px) {
    width: 42%;
    margin-top: 7px;
    margin-bottom: 7px;
    margin-left: 5px;
    margin-right: 5px;
  }
`
export const DirectionDetail = styled.button`
  color: #334155;
  font-family: 'Roboto';
  font-weight: 500;
  text-align: center;
  border: none;
  opacity: ${props => (props.isActive ? 1 : 0.5)};
  cursor: pointer;
  outline: none;
  @media screen and (min-width: 768px) {
    font-size: 25px;
  }
`
