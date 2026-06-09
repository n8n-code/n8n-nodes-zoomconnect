import type { INodeProperties } from 'n8n-workflow';

export const contactsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					]
				}
			},
			"options": [
				{
					"name": "GET Api Rest V 1 Contacts All",
					"value": "GET Api Rest V 1 Contacts All",
					"action": "all",
					"description": "Returns all contacts",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/rest/v1/contacts/all"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/rest/v1/contacts/all",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Contacts"
					],
					"operation": [
						"GET Api Rest V 1 Contacts All"
					]
				}
			}
		},
];
