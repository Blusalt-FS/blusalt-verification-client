export declare class FaceMatchService {
    private readonly client;
    constructor();
    matchBase64(image1: string, image2: string): Promise<any>;
}
