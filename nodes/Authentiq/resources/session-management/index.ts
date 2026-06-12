import type { INodeProperties } from 'n8n-workflow';

export const sessionManagementDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Session Management"
					]
				}
			},
			"options": [
				{
					"name": "Authorize Iframe",
					"value": "Authorize Iframe",
					"action": "Include a session iframe",
					"description": "An OpenID Connect Session Management iframe to facilitate e.g. single sign-on or remote logouts.\n\nThe iframe implements the OIDC postMessage-based [change notification protocol](http://openid.net/specs/openid-connect-session-1_0.html#ChangeNotification) via which a client can receive notifications about session state changes.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"client_id\"]}}/iframe"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{client_id}/iframe",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Session Management"
					],
					"operation": [
						"Authorize Iframe"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "client_id",
			"required": true,
			"description": "Client identifier",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Session Management"
					],
					"operation": [
						"Authorize Iframe"
					]
				}
			}
		},
];
