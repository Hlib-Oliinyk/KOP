import './MediaItem.css'

function MediaItem({ media, title, description, actions }) {
  return (
    <div className="ds-media-item">
      {media}
      <div className="ds-media-item__body">
        {title}
        {description}
      </div>
      {actions && <div className="ds-media-item__actions">{actions}</div>}
    </div>
  )
}

export default MediaItem
