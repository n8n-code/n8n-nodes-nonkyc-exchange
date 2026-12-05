import type { INodeProperties } from 'n8n-workflow';

export const marketsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					]
				}
			},
			"options": [
				{
					"name": "GET Market Getlist",
					"value": "GET Market Getlist",
					"action": "List Markets",
					"description": "Returns all active markets.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/market/getlist"
						}
					}
				},
				{
					"name": "Market Getbyid",
					"value": "Market Getbyid",
					"action": "Get Market Info",
					"description": "Returns one active market by symbol or id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/market/info"
						}
					}
				},
				{
					"name": "GET Market Orderbook",
					"value": "GET Market Orderbook",
					"action": "Get Market Order Book",
					"description": "Returns an order book snapshot of one market.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/market/orderbook"
						}
					}
				},
				{
					"name": "GET Market Candles",
					"value": "GET Market Candles",
					"action": "Get Market Candles",
					"description": "Returns OHLCV candles of one market.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/market/candles"
						}
					}
				},
				{
					"name": "GET Market Trades",
					"value": "GET Market Trades",
					"action": "List Market Trades",
					"description": "Returns the latest trades of one market, newest first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/market/trades"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /market/getlist",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Getlist"
					]
				}
			}
		},
		{
			"displayName": "GET /market/info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"Market Getbyid"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"description": "Market symbol, e.g. BTC/USDT; takes precedence over id",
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
						"Markets"
					],
					"operation": [
						"Market Getbyid"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"description": "Market id; used when symbol is absent",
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
						"Markets"
					],
					"operation": [
						"Market Getbyid"
					]
				}
			}
		},
		{
			"displayName": "GET /market/orderbook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Orderbook"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"description": "Market symbol, e.g. BTC/USDT; takes precedence over marketId",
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
						"Markets"
					],
					"operation": [
						"GET Market Orderbook"
					]
				}
			}
		},
		{
			"displayName": "Market ID",
			"name": "marketId",
			"description": "Market id; used when symbol is absent",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "marketId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Orderbook"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Levels per side, default 100, max 200",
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
						"Markets"
					],
					"operation": [
						"GET Market Orderbook"
					]
				}
			}
		},
		{
			"displayName": "GET /market/candles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Candles"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"required": true,
			"description": "Market symbol, e.g. BTC/USDT or BTC_USDT",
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
						"Markets"
					],
					"operation": [
						"GET Market Candles"
					]
				}
			}
		},
		{
			"displayName": "Resolution",
			"name": "resolution",
			"description": "Candle size in minutes, default 5",
			"default": 5,
			"type": "options",
			"options": [
				{
					"name": "5",
					"value": 5
				},
				{
					"name": "15",
					"value": 15
				},
				{
					"name": "30",
					"value": 30
				},
				{
					"name": "60",
					"value": 60
				},
				{
					"name": "180",
					"value": 180
				},
				{
					"name": "240",
					"value": 240
				},
				{
					"name": "480",
					"value": 480
				},
				{
					"name": "720",
					"value": 720
				},
				{
					"name": "1440",
					"value": 1440
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "resolution",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Candles"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"description": "Range start, Unix seconds, default 0",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Candles"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"description": "Range end (exclusive), Unix seconds, default 0",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Candles"
					]
				}
			}
		},
		{
			"displayName": "Count Back",
			"name": "countBack",
			"description": "Return the newest N candles before to, max 5000",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "countBack",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Candles"
					]
				}
			}
		},
		{
			"displayName": "First Data Request",
			"name": "firstDataRequest",
			"description": "1: newest countBack candles, ignoring from/to; default 0",
			"default": 0,
			"type": "options",
			"options": [
				{
					"name": "0",
					"value": 0
				},
				{
					"name": "1",
					"value": 1
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "firstDataRequest",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Candles"
					]
				}
			}
		},
		{
			"displayName": "GET /market/trades",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Markets"
					],
					"operation": [
						"GET Market Trades"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"description": "Market symbol, e.g. BTC/USDT, default BTC/USDT",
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
						"Markets"
					],
					"operation": [
						"GET Market Trades"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Max items, default 50, max 500",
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
						"Markets"
					],
					"operation": [
						"GET Market Trades"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "Filter by taker side",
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
						"Markets"
					],
					"operation": [
						"GET Market Trades"
					]
				}
			}
		},
];
