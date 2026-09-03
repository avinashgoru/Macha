import { Link } from 'react-router-dom';
import './Button.css';

export default function Button({ 
  children, 
  to, 
  onClick, 
  variant = 'primary', 
  className = '',
  ...props
}) {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  
  if (to) {
    return (
      <Link to={to} className={`${baseClass} ${variantClass} ${className}`} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClass} ${variantClass} ${className}`} {...props}>
      {children}
    </button>
  );
}
