import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { authenticationDescription } from './resources/authentication';
import { clientManagementDescription } from './resources/client-management';
import { sessionManagementDescription } from './resources/session-management';

export class Authentiq implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Authentiq',
                name: 'N8nDevAuthentiq',
                icon: { light: 'file:./authentiq.svg', dark: 'file:./authentiq.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Authentiq Connect OAuth 2.0 OpenID Connect API reference',
                defaults: { name: 'Authentiq' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAuthentiqApi',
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
					"name": "Authentication",
					"value": "Authentication",
					"description": ""
				},
				{
					"name": "Client Management",
					"value": "Client Management",
					"description": ""
				},
				{
					"name": "Session Management",
					"value": "Session Management",
					"description": ""
				}
			],
			"default": ""
		},
		...authenticationDescription,
		...clientManagementDescription,
		...sessionManagementDescription
                ],
        };
}
