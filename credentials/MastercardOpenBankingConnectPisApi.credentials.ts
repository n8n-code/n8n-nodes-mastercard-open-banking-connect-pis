import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class MastercardOpenBankingConnectPisApi implements ICredentialType {
        name = 'N8nDevMastercardOpenBankingConnectPisApi';

        displayName = 'Mastercard Open Banking Connect Pis API';

        icon: Icon = { light: 'file:../nodes/MastercardOpenBankingConnectPis/mastercard-open-banking-connect-pis.svg', dark: 'file:../nodes/MastercardOpenBankingConnectPis/mastercard-open-banking-connect-pis.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Mastercard Open Banking Connect Pis API server',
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
