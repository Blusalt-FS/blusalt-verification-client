"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.blusalt = void 0;
require('dotenv').config();
const facematch_service_1 = require("./services/smartkyc/facematch.service");
class BlusaltVerificationClient {
    get faceMatch() {
        return new facematch_service_1.FaceMatchService();
    }
}
exports.blusalt = new BlusaltVerificationClient();
exports.blusalt.faceMatch.matchBase64('wwww', 'sss');
//# sourceMappingURL=index.js.map