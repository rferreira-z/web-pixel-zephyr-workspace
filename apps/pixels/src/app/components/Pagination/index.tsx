// react component to handle pagination, receives current page, total pages and a function to change page
import React from 'react';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../Button';

interface PaginationProps {
  page: number;
  limit: number;
  count: number;
  onPageChange: (page: number) => void;
}
const Pagination: React.FC<PaginationProps> = ({
  page,
  limit,
  count,
  onPageChange,
}: PaginationProps) => {
  const isLastPage = page === Math.ceil(count / limit);
  const handlePrevious = () => {
    if (page > 1) {
      onPageChange(page - 1);
    }
  };

  const handleNext = () => {
    if (page < Math.ceil(count / limit)) {
      onPageChange(page + 1);
    }
  };

  return (
    <div className="flex items-center justify-center space-x-4">
      <span>
        {`${(page - 1) * limit}-${isLastPage || count < limit ? count : page * limit - 1}`} of{' '}
        {count}
      </span>
      <Button
        variant="secondary"
        onClick={handlePrevious}
        disabled={page === 1}
      >
        <ChevronLeft size={15} />
      </Button>
      <Button variant="secondary" onClick={handleNext} disabled={isLastPage}>
        <ChevronRight size={15} />
      </Button>
    </div>
  );
};
export default Pagination;
