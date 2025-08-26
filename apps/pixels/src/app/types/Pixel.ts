import { NFTMetadataAttribute } from "./Nft";

export interface Pixel {
    _id?: string; // Optional for new documents
    name: string;
    description?: string;
    value: string;
    url: string;
    odds: number;
  
    // NFT Attributes
    minted: boolean;
    cid?: string;
    image?: string; // IPFS URL
    attributes?: NFTMetadataAttribute[];
  
    organic: boolean;
  
    transactionId?: string;
  }