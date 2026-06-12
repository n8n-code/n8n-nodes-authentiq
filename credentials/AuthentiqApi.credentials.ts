import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AuthentiqApi implements ICredentialType {
        name = 'N8nDevAuthentiqApi';

        displayName = 'Authentiq API';

        icon: Icon = { light: 'file:../nodes/Authentiq/authentiq.svg', dark: 'file:../nodes/Authentiq/authentiq.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://connect.authentiq.io',
                        required: true,
                        placeholder: 'https://connect.authentiq.io',
                        description: 'The base URL of your Authentiq API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
