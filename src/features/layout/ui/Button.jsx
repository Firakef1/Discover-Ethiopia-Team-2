// Shared UI (optional): other students MAY use this so buttons look the same everywhere.
// TODO (Student 1): style the variants ('primary' | 'secondary' | 'ghost') to match the design.
export default function Button({ variant = 'primary', className = '', ...props }) {
  return <button className={`btn btn-${variant} ${className}`} {...props} />
}
