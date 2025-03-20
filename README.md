## Blusalt Verification Client Library

### Authentication
NOTE: Set Three env variable on your application
```code
API_KEY=app_key
CLIENT_ID=clientid
APP_NAME=app_name
```

### Usage

```node
import { blusalt } from '@blusalt/blusalt-verification-client';

//Facial Verification
blusalt.faceMatch.matchBase64('base64Image1', 'base64Image2')
```