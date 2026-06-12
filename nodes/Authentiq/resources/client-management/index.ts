import type { INodeProperties } from 'n8n-workflow';

export const clientManagementDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					]
				}
			},
			"options": [
				{
					"name": "Client",
					"value": "Client",
					"action": "List clients",
					"description": "Retrieve a list of clients.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/client"
						}
					}
				},
				{
					"name": "Create Client",
					"value": "Create Client",
					"action": "Register a client",
					"description": "Register a new client with this Authentiq Connect provider.\n\nThis endpoint is compatible with [OIDC's Client Registration](http://openid.net/specs/openid-connect-registration-1_0.html) extension.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/client"
						}
					}
				},
				{
					"name": "Client Client ID",
					"value": "Client Client ID",
					"action": "Delete a client",
					"description": "Delete a previously registered client.\n",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/client/{{$parameter[\"client_id\"]}}"
						}
					}
				},
				{
					"name": "Get Client",
					"value": "Get Client",
					"action": "View a client",
					"description": "Retrieve the configuration of a previously registered client.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/client/{{$parameter[\"client_id\"]}}"
						}
					}
				},
				{
					"name": "Update Client",
					"value": "Update Client",
					"action": "Update a client",
					"description": "Update the configuration of a previously registered client.\n",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/client/{{$parameter[\"client_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /client",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Client"
					]
				}
			}
		},
		{
			"displayName": "Client Registration Token API Key",
			"name": "security_client_registration_token",
			"type": "string",
			"default": "",
			"description": "Client management via registration token.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Client"
					]
				}
			}
		},
		{
			"displayName": "POST /client",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Application Type",
			"name": "application_type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "application_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "client_id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "client_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Name",
			"name": "client_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "client_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Uri",
			"name": "client_uri",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "client_uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Contacts",
			"name": "contacts",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "contacts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Default Max Age",
			"name": "default_max_age",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "default_max_age",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Default Scopes",
			"name": "default_scopes",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "default_scopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Grant Types",
			"name": "grant_types",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "grant_types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Logo Uri",
			"name": "logo_uri",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "logo_uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Policy Uri",
			"name": "policy_uri",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "policy_uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Redirect Uris",
			"name": "redirect_uris",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "redirect_uris",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Response Types",
			"name": "response_types",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "response_types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Tos Uri",
			"name": "tos_uri",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "tos_uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "Client Registration Token API Key",
			"name": "security_client_registration_token",
			"type": "string",
			"default": "",
			"description": "Client management via registration token.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Create Client"
					]
				}
			}
		},
		{
			"displayName": "DELETE /client/{client_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Client Client ID"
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
						"Client Management"
					],
					"operation": [
						"Client Client ID"
					]
				}
			}
		},
		{
			"displayName": "Client Registration Token API Key",
			"name": "security_client_registration_token",
			"type": "string",
			"default": "",
			"description": "Client management via registration token.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Client Client ID"
					]
				}
			}
		},
		{
			"displayName": "GET /client/{client_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Get Client"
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
						"Client Management"
					],
					"operation": [
						"Get Client"
					]
				}
			}
		},
		{
			"displayName": "Client Registration Token API Key",
			"name": "security_client_registration_token",
			"type": "string",
			"default": "",
			"description": "Client management via registration token.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Get Client"
					]
				}
			}
		},
		{
			"displayName": "PUT /client/{client_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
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
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Application Type",
			"name": "application_type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "application_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "client_id",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "client_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Name",
			"name": "client_name",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "client_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Uri",
			"name": "client_uri",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "client_uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Contacts",
			"name": "contacts",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "contacts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Default Max Age",
			"name": "default_max_age",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "default_max_age",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Default Scopes",
			"name": "default_scopes",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "default_scopes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Grant Types",
			"name": "grant_types",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "grant_types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Logo Uri",
			"name": "logo_uri",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "logo_uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Policy Uri",
			"name": "policy_uri",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "policy_uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Redirect Uris",
			"name": "redirect_uris",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "redirect_uris",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Response Types",
			"name": "response_types",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "response_types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Tos Uri",
			"name": "tos_uri",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "tos_uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
		{
			"displayName": "Client Registration Token API Key",
			"name": "security_client_registration_token",
			"type": "string",
			"default": "",
			"description": "Client management via registration token.",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Client Management"
					],
					"operation": [
						"Update Client"
					]
				}
			}
		},
];
