import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FlowButton = ({ to, children = 'View course', className = '' }) => (
  <Link to={to} className={`flow-button ${className}`}>
    <span className="flow-button-icon" aria-hidden="true">
      <ArrowRight size={16} />
    </span>
    <span>{children}</span>
  </Link>
);

export default FlowButton;
