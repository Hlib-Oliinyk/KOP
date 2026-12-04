import { useDispatch, useSelector } from 'react-redux'
import { Button, Icon } from '../../design-system'
import { selectIsFavorite, toggleFavorite } from '../../store/favoritesSlice'

function FavoriteButton({ pokemon, withLabel = false }) {
  const isFavorite = useSelector((state) => selectIsFavorite(state, pokemon.id))
  const dispatch = useDispatch()

  const actionLabel = isFavorite ? `Прибрати ${pokemon.name} з обраного` : `Додати ${pokemon.name} в обране`
  const icon = <Icon name="star" filled={isFavorite} tone={isFavorite ? 'warning' : 'current'} />
  const handleClick = () => dispatch(toggleFavorite(pokemon))

  if (withLabel) {
    return (
      <Button size="sm" shape="pill" pressed={isFavorite} startIcon={icon} title={actionLabel} onClick={handleClick}>
        {isFavorite ? 'В обраному' : 'Додати в обране'}
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      shape="pill"
      iconOnly
      pressed={isFavorite}
      aria-label={actionLabel}
      title={actionLabel}
      onClick={handleClick}
    >
      {icon}
    </Button>
  )
}

export default FavoriteButton
