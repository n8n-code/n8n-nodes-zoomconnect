import type { INodeProperties } from 'n8n-workflow';

export const smsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sms"
					]
				}
			},
			"options": [
				{
					"name": "GET Api Rest V 1 Sms Send",
					"value": "GET Api Rest V 1 Sms Send",
					"action": "send",
					"description": "Returns an example of the data to POST to send a single message.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/rest/v1/sms/send"
						}
					}
				},
				{
					"name": "GET Api Rest V 1 Sms Send Bulk",
					"value": "GET Api Rest V 1 Sms Send Bulk",
					"action": "send-bulk",
					"description": "Returns an example of the data to POST to send multiple messages in one transaction.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/rest/v1/sms/send-bulk"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/rest/v1/sms/send",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sms"
					],
					"operation": [
						"GET Api Rest V 1 Sms Send"
					]
				}
			}
		},
		{
			"displayName": "GET /api/rest/v1/sms/send-bulk",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sms"
					],
					"operation": [
						"GET Api Rest V 1 Sms Send Bulk"
					]
				}
			}
		},
];
