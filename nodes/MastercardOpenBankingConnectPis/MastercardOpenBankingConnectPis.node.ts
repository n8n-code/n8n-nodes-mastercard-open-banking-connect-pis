import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { healthDescription } from './resources/health';

export class MastercardOpenBankingConnectPis implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Mastercard Open Banking Connect Pis',
                name: 'N8nDevMastercardOpenBankingConnectPis',
                icon: { light: 'file:./mastercard-open-banking-connect-pis.svg', dark: 'file:./mastercard-open-banking-connect-pis.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Open Banking - Payments initiation service',
                defaults: { name: 'Mastercard Open Banking Connect Pis' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevMastercardOpenBankingConnectPisApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Health",
					"value": "Health",
					"description": "Open banking connect health status"
				}
			],
			"default": ""
		},
		...healthDescription
                ],
        };
}
