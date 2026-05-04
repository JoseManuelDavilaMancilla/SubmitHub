import styles from './Button.module.css'

function Button({ variant = 'primary', className = '', ...props }) {
  const variantClass =
    variant === 'outline' ? styles.outline : styles.primary

  return (
    <button
      type="button"
      className={`${styles.button} ${variantClass} ${className}`}
      {...props}
    />
  )
}

export default Button
