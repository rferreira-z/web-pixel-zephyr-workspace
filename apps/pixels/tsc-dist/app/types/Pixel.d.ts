import { NFTMetadataAttribute } from "./Nft";
export interface Pixel {
    _id?: string;
    name: string;
    description?: string;
    value: string;
    url: string;
    odds: number;
    minted: boolean;
    cid?: string;
    image?: string;
    attributes?: NFTMetadataAttribute[];
    organic: boolean;
    transactionId?: string;
}
//# sourceMappingURL=Pixel.d.ts.map