import type { INodeProperties } from 'n8n-workflow';

export const templatesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					]
				}
			},
			"options": [
				{
					"name": "GET Api Rest V 1 Templates All",
					"value": "GET Api Rest V 1 Templates All",
					"action": "all",
					"description": "Returns all templates",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/rest/v1/templates/all"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/rest/v1/templates/all",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Templates"
					],
					"operation": [
						"GET Api Rest V 1 Templates All"
					]
				}
			}
		},
];
