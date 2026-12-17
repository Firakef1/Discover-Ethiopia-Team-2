// Shared UI (optional): a plain card container (background, rounded corners, shadow).
// TODO (Student 1): style it using the tokens in src/styles/theme.css.
export default function Card({ as: Tag = 'div', className = '', ...props }) {
  return <Tag className={`card ${className}`} {...props} />
}
