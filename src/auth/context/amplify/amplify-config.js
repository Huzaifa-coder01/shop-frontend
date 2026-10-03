import { Amplify } from 'aws-amplify';

import { CONFIG } from 'src/config-global';

// ----------------------------------------------------------------------

export function AmplifyConfig() {
  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: CONFIG.amplify.userPoolId,
        userPoolClientId: CONFIG.amplify.userPoolWebClientId,
        region: CONFIG.amplify.region,
      },
    },
  });

  return null;
}
