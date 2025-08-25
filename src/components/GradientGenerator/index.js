import {Component} from 'react'

import GradientDirectionItem from '../GradientDirectionItem'

import {
  GradientGeneratorMainBgContainer,
  GradientGeneratorContentBgContainer,
  GradientGeneratorTitle,
  GradientGeneratorDirectionTitle,
  DirectionUnorderedList,
  ColorInputTextContainer,
  ColorInputDetails,
  ColorHexCode,
  ColorInput,
  GenerateButton,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]

class GradientGenerator extends Component {
  state = {
    gradientDirection: gradientDirectionsList[0].value,
    activeDirectionId: gradientDirectionsList[0].directionId,
    firstColorSelection: '#8ae323',
    secondColorSelection: '#014f7b',
    appliedFirstColor: '#8ae323',
    appliedSecondColor: '#014f7b',
  }

  changeFirstSelection = event => {
    this.setState({firstColorSelection: event.target.value})
  }

  changeSecondSelection = event => {
    this.setState({secondColorSelection: event.target.value})
  }

  changeColorOnClick = id => {
    this.setState({activeDirectionId: id})
  }

  generateNewBackground = () => {
    const {
      activeDirectionId,
      firstColorSelection,
      secondColorSelection,
    } = this.state

    const selectedDirection = gradientDirectionsList.find(
      each => each.directionId === activeDirectionId,
    )

    this.setState({
      gradientDirection: selectedDirection.value,
      appliedFirstColor: firstColorSelection,
      appliedSecondColor: secondColorSelection,
    })
  }

  firstColorOptionContainer = () => {
    const {firstColorSelection} = this.state
    return (
      <ColorInputDetails>
        <ColorHexCode>{firstColorSelection}</ColorHexCode>
        <ColorInput
          type="color"
          value={firstColorSelection}
          onChange={this.changeFirstSelection}
        />
      </ColorInputDetails>
    )
  }

  secondColorOptionContainer = () => {
    const {secondColorSelection} = this.state
    return (
      <ColorInputDetails>
        <ColorHexCode>{secondColorSelection}</ColorHexCode>
        <ColorInput
          type="color"
          value={secondColorSelection}
          onChange={this.changeSecondSelection}
        />
      </ColorInputDetails>
    )
  }

  render() {
    const {
      gradientDirection,
      appliedFirstColor,
      appliedSecondColor,
      activeDirectionId,
    } = this.state

    return (
      <GradientGeneratorMainBgContainer
        directionProp={gradientDirection}
        firstColorValue={appliedFirstColor}
        secondColorValue={appliedSecondColor}
        data-testid="gradientGenerator"
      >
        <GradientGeneratorContentBgContainer>
          <GradientGeneratorTitle>
            Generate a CSS Color Gradient
          </GradientGeneratorTitle>
          <GradientGeneratorDirectionTitle>
            Choose Direction
          </GradientGeneratorDirectionTitle>
          <DirectionUnorderedList>
            {gradientDirectionsList.map(eachDirection => (
              <GradientDirectionItem
                key={eachDirection.directionId}
                directionDetails={eachDirection}
                changeColorOnClick={this.changeColorOnClick}
                isActive={activeDirectionId === eachDirection.directionId}
              />
            ))}
          </DirectionUnorderedList>
          <GradientGeneratorDirectionTitle>
            Pick the Colors
          </GradientGeneratorDirectionTitle>
          <ColorInputTextContainer>
            {this.firstColorOptionContainer()}
            {this.secondColorOptionContainer()}
          </ColorInputTextContainer>
          <GenerateButton type="button" onClick={this.generateNewBackground}>
            Generate
          </GenerateButton>
        </GradientGeneratorContentBgContainer>
      </GradientGeneratorMainBgContainer>
    )
  }
}

export default GradientGenerator
