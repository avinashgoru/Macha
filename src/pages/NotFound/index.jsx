import React from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '../../components/common/SEO/SEO';
import EmptyState from '../../components/common/EmptyState/EmptyState';
import './NotFound.css';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <SEO 
        title="Page Not Found — MACHÁ" 
        description="The page you are looking for does not exist." 
      />
      <div className="container" style={{ paddingTop: 'var(--space-12)' }}>
        <EmptyState 
          title="Page Not Found"
          message="We couldn't find the page you were looking for."
          actionText="Return to Menu"
          onAction={() => navigate('/menu')}
        />
      </div>
    </div>
  );
}
