import type { INodeProperties } from 'n8n-workflow';

export const publicDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Public"
					]
				}
			},
			"options": [
				{
					"name": "Get Withdrawal Fees",
					"value": "Get Withdrawal Fees",
					"action": "List Withdrawal Fees",
					"description": "Returns the withdrawal fee of each listed asset, with its USD value.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/withdrawal-fees"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /withdrawal-fees",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Public"
					],
					"operation": [
						"Get Withdrawal Fees"
					]
				}
			}
		},
];
