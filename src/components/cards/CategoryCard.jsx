import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../common/Icons';
import './CategoryCard.css';

export function CategoryCard({ id, title, description, count, icon, href }) {
  return (
    <Link to={href || `/algorithms?category=${id}`} className="category-card">
      <div className="cat-icon-box">
        <Icon name={icon || 'layers'} size={24} />
      </div>
      <h4 className="cat-title">{title}</h4>
      <p className="cat-desc">{description}</p>
      <div className="cat-footer">
        <span>{count} Algorithms</span>
        <Icon name="arrowRight" size={15} />
      </div>
    </Link>
  );
}
