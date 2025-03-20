import { BlusaltClient } from '../../utils/client.util';
import { SERVICE_URLS } from '../../constants/service';

export class FaceMatchService {
    private readonly client;
    constructor() {
        this.client = new BlusaltClient();
    }

    async matchBase64(image1: string, image2: string): Promise<any> {
        try {
            const response = await this.client.post(SERVICE_URLS.FACE_MATCH, {
                image_1: image1,
                image_2: image2
            });

            return response;
        } catch (error) {
            console.log({ error})
        }
    }
}
