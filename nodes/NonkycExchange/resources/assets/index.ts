import type { INodeProperties } from 'n8n-workflow';

export const assetsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					]
				}
			},
			"options": [
				{
					"name": "Asset Getlist",
					"value": "Asset Getlist",
					"action": "List Assets",
					"description": "Returns the active assets, optionally filtered by name and paged.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/asset/getlist"
						}
					}
				},
				{
					"name": "Asset Info",
					"value": "Asset Info",
					"action": "Get Asset Info",
					"description": "Returns one asset by ticker or id, with its markets and pools.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/asset/info"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /asset/getlist",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Asset Getlist"
					]
				}
			}
		},
		{
			"displayName": "Search",
			"name": "search",
			"description": "Filter by asset name, case-insensitive substring",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "search",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Asset Getlist"
					]
				}
			}
		},
		{
			"displayName": "Skip",
			"name": "skip",
			"description": "Items to skip, default 0",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "skip",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Asset Getlist"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Max items, 1-3000, default all",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Asset Getlist"
					]
				}
			}
		},
		{
			"displayName": "GET /asset/info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Asset Info"
					]
				}
			}
		},
		{
			"displayName": "Ticker",
			"name": "ticker",
			"description": "Asset ticker, e.g. BTC; takes precedence over id",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ticker",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Assets"
					],
					"operation": [
						"Asset Info"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "Asset id; used when ticker is absent",
			"default": "",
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
						"Assets"
					],
					"operation": [
						"Asset Info"
					]
				}
			}
		},
];
