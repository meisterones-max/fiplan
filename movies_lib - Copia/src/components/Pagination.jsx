import React from 'react';
import './Pagination.css';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const generatePages = () => {
    const pages = [];
    const delta = 2;

    const range = [];
    for (
      let i = Math.max(2, currentPage - delta);
      i <= Math.min(totalPages - 1, currentPage + delta);
      i++
    ) {
      range.push(i);
    }

    if (currentPage - delta > 2) {
      range.unshift('...');
    }
    if (currentPage + delta < totalPages - 1) {
      range.push('...');
    }
    // Evitar duplicacao
    const finalPages = [1,...range];

    if (totalPages > 1 && !finalPages.includes(totalPages)) {
    finalPages.push(totalPages);
  }
    // if (currentPage > delta + 1) finalPages.push(1);
    //  finalPages.push(...range);
    // if (currentPage < totalPages - delta) finalPages.push(totalPages);

    return finalPages;
  };

  const pages = generatePages();

  return (
    <div className="pagination">
      {currentPage > 1 && (
        <button onClick={() => onPageChange(1)}>{'<<'}</button>
      )}

      {pages.map((p, index) =>
       p === '...' ? (
    <span key={`dots-${index}`} className="dots">...</span>
  ) : (
    <button
      key={`page-${p}`} // ← garante que mesmo "5" não repita
      onClick={() => onPageChange(p)}
      className={p === currentPage ? 'active' : ''}
    >
      {p}
    </button>
  )
)}

      {currentPage < totalPages && (
        <button onClick={() => onPageChange(totalPages)}>{'>>'}</button>
      )}
    </div>
  );
};

export default Pagination;
