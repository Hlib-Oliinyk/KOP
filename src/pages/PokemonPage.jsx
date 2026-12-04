import { Link, useParams } from 'react-router'
import { Icon, Stack, Text, TextLink } from '../design-system'
import PokemonDetails from '../components/details/PokemonDetails'
import NotFoundState from '../components/status/NotFoundState'
import { HOME_PATH } from '../routes/paths'

const POKEMON_ID_PATTERN = /^[1-9]\d*$/

function PokemonPage() {
  const { id } = useParams()
  const isValidId = POKEMON_ID_PATTERN.test(id)

  return (
    <Stack gap={4}>
      <Stack direction="row">
        <TextLink as={Link} to={HOME_PATH} tone="primary" startIcon={<Icon name="arrow-left" size="sm" />}>
          <Text as="span" tone="inherit">
            Назад до списку
          </Text>
        </TextLink>
      </Stack>

      {isValidId ? (
        <PokemonDetails id={id} />
      ) : (
        <NotFoundState title="Покемона не знайдено" message={`"${id}" - некоректний ідентифікатор покемона.`} />
      )}
    </Stack>
  )
}

export default PokemonPage
