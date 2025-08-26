import React from 'react';
interface PaginationProps {
    page: number;
    limit: number;
    count: number;
    onPageChange: (page: number) => void;
}
declare const Pagination: React.FC<PaginationProps>;
export default Pagination;
//# sourceMappingURL=index.d.ts.map