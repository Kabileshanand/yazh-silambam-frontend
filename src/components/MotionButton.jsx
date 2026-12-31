import React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { useNavigate } from 'react-router-dom';

const MotionButton = ({ label, className, to, state }) => {
  const navigate = useNavigate();
  const isExternal = to?.startsWith('http');

  const handleClick = () => {
    if (!to) return;
    if (isExternal) {
      window.location.assign(to);
    } else {
      navigate(to, { state });
    }
  };

  const buttonContent = (
    <>
      <span className="motion-btn-circle" aria-hidden="true"></span>
      <div className="motion-btn-icon">
        <ArrowRight size={20} />
      </div>
      <span className="motion-btn-text">
        {label}
      </span>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noopener noreferrer"
        className={cn('motion-btn-container group', className)}
      >
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={cn(
        'motion-btn-container group',
        className
      )}
    >
      {buttonContent}
    </button>
  );
};

export default MotionButton;
