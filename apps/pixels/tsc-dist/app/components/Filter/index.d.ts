import React from 'react';
type FilterOption = {
    label: string;
    value?: string | number | boolean;
    color: string;
};
type FilterProps = {
    options: FilterOption[];
    defaultOption: number;
    handleChange?: (option: string | number | boolean | undefined) => void;
};
declare const Filter: React.FC<FilterProps>;
export default Filter;
//# sourceMappingURL=index.d.ts.map