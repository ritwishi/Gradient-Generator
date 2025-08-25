// Write your code here
import {GradientListItemDirection, DirectionDetail} from './styledComponents'

const GradientDirectionItem = props => {
  const {directionDetails, changeColorOnClick, isActive} = props
  const {directionId, displayText} = directionDetails

  const onClickChangeColor = () => {
    changeColorOnClick(directionId)
  }

  return (
    <GradientListItemDirection>
      <DirectionDetail
        isActive={isActive}
        type="button"
        onClick={onClickChangeColor}
      >
        {displayText}
      </DirectionDetail>
    </GradientListItemDirection>
  )
}

export default GradientDirectionItem
