require('dotenv').config();
import config from './config/index';
import { FaceMatchService } from './services/smartkyc/facematch.service';

class BlusaltVerificationClient {
    get faceMatch() {
        return new FaceMatchService();
    }
}

export const blusalt = new BlusaltVerificationClient();

blusalt.faceMatch.matchBase64('wwww', 'sss')