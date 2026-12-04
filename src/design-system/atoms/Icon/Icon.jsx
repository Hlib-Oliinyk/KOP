import { cx } from '../../utils/cx'
import { ICON_PATHS } from './iconPaths'
import './Icon.css'

function Icon({ name, size = 'md', tone = 'current', filled = false, label }) {
  return (
    <svg
      className={cx('ds-icon', `ds-icon--${size}`, `ds-icon--${tone}`, filled && 'ds-icon--filled')}
      viewBox="0 0 24 24"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  )
}

export default Icon
