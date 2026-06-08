import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Get Profile",
					"value": "Get Profile",
					"action": "Get Profile",
					"description": "get_profile Private API: Request confirmed profile data for your unique member ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/get_profile"
						}
					}
				},
				{
					"name": "Get Token",
					"value": "Get Token",
					"action": "Get Token",
					"description": "request_token Private API: Request a Proof token to let the member confirm in a popup interface\n\n        {\"id\":\"qjgblv72bzzio\",\"type\":\"Proof\",\"active\":true,\"name\":\"New Proof\"}\n\nStep 2. Create a verifyProfile Public Web link: Use the Proof token id as the token argument in your public URL used to open a new target popup. This activity is where members may confirm immediately.\n    \n        https://staging.truanon.com/verifyProfile?id=john_doe&service=securecannabisalliance&token=qjgblv72bzzio",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/request_token"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/get_profile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Profile"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"description": "This is your unique username or member ID",
			"default": "{{your-member-id}}",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Profile"
					]
				}
			}
		},
		{
			"displayName": "Service",
			"name": "service",
			"description": "The service name given to you by TruAnon",
			"default": "{{service-identifier}}",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Profile"
					]
				}
			}
		},
		{
			"displayName": "GET /api/request_token",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Token"
					]
				}
			}
		},
		{
			"displayName": "Id",
			"name": "id",
			"description": "This is your unique username or member ID",
			"default": "{{your-member-id}}",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Token"
					]
				}
			}
		},
		{
			"displayName": "Service",
			"name": "service",
			"description": "The service name given to you by TruAnon",
			"default": "{{service-identifier}}",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Token"
					]
				}
			}
		},
];
