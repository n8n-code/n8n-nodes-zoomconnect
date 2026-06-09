import type { INodeProperties } from 'n8n-workflow';

export const groupsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					]
				}
			},
			"options": [
				{
					"name": "GET Api Rest V 1 Groups All",
					"value": "GET Api Rest V 1 Groups All",
					"action": "all",
					"description": "Returns all groups",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/rest/v1/groups/all"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/rest/v1/groups/all",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"GET Api Rest V 1 Groups All"
					]
				}
			}
		},
];
