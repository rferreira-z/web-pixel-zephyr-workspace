import { Pixel } from '../types/Pixel';
declare const usePixelsApi: () => {
    latestPixel: Pixel | undefined;
    pixels: Pixel[];
    loading: boolean;
    error: string | null;
    limit: number;
    setLimit: import("react").Dispatch<import("react").SetStateAction<number>>;
    page: number;
    setPage: import("react").Dispatch<import("react").SetStateAction<number>>;
    count: number;
    organic: boolean | undefined;
    setOrganic: import("react").Dispatch<import("react").SetStateAction<boolean | undefined>>;
    minted: boolean | undefined;
    setMinted: import("react").Dispatch<import("react").SetStateAction<boolean | undefined>>;
    odds: number;
    setOdds: import("react").Dispatch<import("react").SetStateAction<number>>;
};
export default usePixelsApi;
//# sourceMappingURL=usePixelsApi.d.ts.map