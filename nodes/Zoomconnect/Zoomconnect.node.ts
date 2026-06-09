import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { accountDescription } from './resources/account';
import { contactsDescription } from './resources/contacts';
import { groupsDescription } from './resources/groups';
import { smsDescription } from './resources/sms';
import { templatesDescription } from './resources/templates';

export class Zoomconnect implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'zoomconnect',
		name: 'N8nDevZoomconnect',
		icon: { light: 'file:./zoomconnect.png', dark: 'file:./zoomconnect.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'World\'s greatest SMS API',
		defaults: { name: 'zoomconnect' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevZoomconnectApi',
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
					"name": "Account",
					"value": "Account",
					"description": "Core information related to your account"
				},
				{
					"name": "Contacts",
					"value": "Contacts",
					"description": "Manage contacts"
				},
				{
					"name": "Groups",
					"value": "Groups",
					"description": "Manage groups"
				},
				{
					"name": "Sms",
					"value": "Sms",
					"description": "Send and schedule messages"
				},
				{
					"name": "Templates",
					"value": "Templates",
					"description": "Manage your templates"
				}
			],
			"default": ""
		},
		...accountDescription,
		...contactsDescription,
		...groupsDescription,
		...smsDescription,
		...templatesDescription
		],
	};
}
