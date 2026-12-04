import './VisuallyHidden.css'

function VisuallyHidden({ as: Component = 'span', children, ...props }) {
  return (
    <Component {...props} className="ds-visually-hidden">
      {children}
    </Component>
  )
}

export default VisuallyHidden
