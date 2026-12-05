import type { INodeProperties } from 'n8n-workflow';

export const poolsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					]
				}
			},
			"options": [
				{
					"name": "Pool Getlist",
					"value": "Pool Getlist",
					"action": "List Pools",
					"description": "Returns all active liquidity pools.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pool/getlist"
						}
					}
				},
				{
					"name": "Get Pool",
					"value": "Get Pool",
					"action": "Get Pool Info",
					"description": "Returns one active liquidity pool by symbol or id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pool/info"
						}
					}
				},
				{
					"name": "GET Pool Trades",
					"value": "GET Pool Trades",
					"action": "List Pool Trades",
					"description": "Returns the latest trades of one liquidity pool, newest first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pool/trades"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /pool/getlist",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Pool Getlist"
					]
				}
			}
		},
		{
			"displayName": "GET /pool/info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Get Pool"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"description": "Pool symbol, e.g. BTC/USDT; takes precedence over id",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "symbol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"Get Pool"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "Pool id; used when symbol is absent",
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
						"Pools"
					],
					"operation": [
						"Get Pool"
					]
				}
			}
		},
		{
			"displayName": "GET /pool/trades",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"GET Pool Trades"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"required": true,
			"description": "Pool symbol, e.g. BTC/USDT or BTC_USDT",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "symbol",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"GET Pool Trades"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Max items, default 50, max 200",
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
						"Pools"
					],
					"operation": [
						"GET Pool Trades"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "Filter by trade side",
			"default": "buy",
			"type": "options",
			"options": [
				{
					"name": "Buy",
					"value": "buy"
				},
				{
					"name": "Sell",
					"value": "sell"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pools"
					],
					"operation": [
						"GET Pool Trades"
					]
				}
			}
		},
];
