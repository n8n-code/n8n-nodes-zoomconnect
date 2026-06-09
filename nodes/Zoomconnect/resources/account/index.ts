import type { INodeProperties } from 'n8n-workflow';

export const accountDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					]
				}
			},
			"options": [
				{
					"name": "Get Balance",
					"value": "Get Balance",
					"action": "balance",
					"description": "Returns your account's credit balance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/rest/v1/account/balance"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/rest/v1/account/balance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account"
					],
					"operation": [
						"Get Balance"
					]
				}
			}
		},
];
