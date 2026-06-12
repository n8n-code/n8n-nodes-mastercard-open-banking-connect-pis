import type { INodeProperties } from 'n8n-workflow';

export const healthDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Health"
					]
				}
			},
			"options": [
				{
					"name": "GET Payments Health",
					"value": "GET Payments Health",
					"action": "Returns the status of each connectivity provider",
					"description": "Returns the status of each connectivity provider",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/payments/health"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /payments/health",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Health"
					],
					"operation": [
						"GET Payments Health"
					]
				}
			}
		},
];
