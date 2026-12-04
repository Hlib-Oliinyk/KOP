import { cx } from '../../utils/cx'
import './Avatar.css'

function Avatar({ src, alt = '', size = 'md', framed = false, loading = 'lazy', ...props }) {
  return (
    <img
      {...props}
      src={src}
      alt={alt}
      loading={loading}
      className={cx('ds-avatar', `ds-avatar--${size}`, framed && 'ds-avatar--framed')}
    />
  )
}

export default Avatar
