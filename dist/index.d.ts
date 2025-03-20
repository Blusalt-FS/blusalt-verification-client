import { FaceMatchService } from './services/smartkyc/facematch.service';
declare class BlusaltVerificationClient {
    get faceMatch(): FaceMatchService;
}
export declare const blusalt: BlusaltVerificationClient;
export {};
