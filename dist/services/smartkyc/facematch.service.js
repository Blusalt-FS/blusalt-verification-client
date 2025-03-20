"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FaceMatchService = void 0;
const client_util_1 = require("../../utils/client.util");
const service_1 = require("../../constants/service");
class FaceMatchService {
    constructor() {
        this.client = new client_util_1.BlusaltClient();
    }
    async matchBase64(image1, image2) {
        try {
            const response = await this.client.post(service_1.SERVICE_URLS.FACE_MATCH, {
                image_1: image1,
                image_2: image2
            });
            return response;
        }
        catch (error) {
            console.log({ error });
        }
    }
}
exports.FaceMatchService = FaceMatchService;
//# sourceMappingURL=facematch.service.js.map