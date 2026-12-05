import type { INodeProperties } from 'n8n-workflow';

export const supplementaryEndpointsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					]
				}
			},
			"options": [
				{
					"name": "Get Exchange Info",
					"value": "Get Exchange Info",
					"action": "Get exchange info",
					"description": "Returns a fixed description of the exchange and its feed capabilities.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/info"
						}
					}
				},
				{
					"name": "Get Server Time",
					"value": "Get Server Time",
					"action": "Get Server Time",
					"description": "Returns the current server time in milliseconds.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/time"
						}
					}
				},
				{
					"name": "GET Summary",
					"value": "GET Summary",
					"action": "Market summary feed",
					"description": "Returns one summary row per active spot market (CoinMarketCap format).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/summary"
						}
					}
				},
				{
					"name": "GET Cmcassets",
					"value": "GET Cmcassets",
					"action": "Asset feed",
					"description": "Returns listed assets keyed by ticker, with withdrawal, deposit and fee details (CoinMarketCap format).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/cmcassets"
						}
					}
				},
				{
					"name": "GET Cmctickers",
					"value": "GET Cmctickers",
					"action": "Ticker feed",
					"description": "Returns active spot markets keyed by BASE_QUOTE with last price and 24h volumes (CoinMarketCap format).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/cmctickers"
						}
					}
				},
				{
					"name": "GET Cmcorderbook",
					"value": "GET Cmcorderbook",
					"action": "Order book feed",
					"description": "Returns bids and asks of one market as price/quantity pairs (CoinMarketCap format).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/cmcorderbook/{{$parameter[\"symbol\"]}}"
						}
					}
				},
				{
					"name": "GET Cmctrades",
					"value": "GET Cmctrades",
					"action": "Recent trades feed",
					"description": "Returns the most recent trades of one market, newest first (CoinMarketCap format).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/cmctrades/{{$parameter[\"symbol\"]}}"
						}
					}
				},
				{
					"name": "GET Markets",
					"value": "GET Markets",
					"action": "List markets",
					"description": "Returns active spot markets and liquidity pools with ids and web URLs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/markets"
						}
					}
				},
				{
					"name": "Trades",
					"value": "Trades",
					"action": "List trades since",
					"description": "Returns up to 1000 trades of a market or pool after a given trade, oldest first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/trades"
						}
					}
				},
				{
					"name": "GET Orders Snapshot",
					"value": "GET Orders Snapshot",
					"action": "Order book snapshot",
					"description": "Returns up to 1000 bids and 1000 asks of one market by market id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/snapshot"
						}
					}
				},
				{
					"name": "GET Pairs",
					"value": "GET Pairs",
					"action": "List pairs",
					"description": "Returns every active spot market and liquidity pool as a trading pair.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pairs"
						}
					}
				},
				{
					"name": "GET Ticker",
					"value": "GET Ticker",
					"action": "Get ticker",
					"description": "Returns 24h ticker statistics for one market (CoinGecko format).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/ticker/{{$parameter[\"symbol\"]}}"
						}
					}
				},
				{
					"name": "GET Tickers",
					"value": "GET Tickers",
					"action": "List tickers",
					"description": "Returns 24h ticker statistics for every active spot market (CoinGecko format).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tickers"
						}
					}
				},
				{
					"name": "GET Orderbook",
					"value": "GET Orderbook",
					"action": "Get order book",
					"description": "Returns bids and asks of one market as price/quantity pairs (CoinGecko format).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orderbook"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /info",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"Get Exchange Info"
					]
				}
			}
		},
		{
			"displayName": "GET /time",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"Get Server Time"
					]
				}
			}
		},
		{
			"displayName": "GET /summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Summary"
					]
				}
			}
		},
		{
			"displayName": "GET /cmcassets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmcassets"
					]
				}
			}
		},
		{
			"displayName": "GET /cmctickers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmctickers"
					]
				}
			}
		},
		{
			"displayName": "GET /cmcorderbook/{symbol}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmcorderbook"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"required": true,
			"description": "Market as BTC_USDT, or BTC/USDT as two path segments",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmcorderbook"
					]
				}
			}
		},
		{
			"displayName": "Depth",
			"name": "depth",
			"description": "Total levels, half per side; default 100",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "depth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmcorderbook"
					]
				}
			}
		},
		{
			"displayName": "Level",
			"name": "level",
			"description": "1 best bid/ask, 2 use depth (default), 3 full book",
			"default": 1,
			"type": "options",
			"options": [
				{
					"name": "1",
					"value": 1
				},
				{
					"name": "2",
					"value": 2
				},
				{
					"name": "3",
					"value": 3
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "level",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmcorderbook"
					]
				}
			}
		},
		{
			"displayName": "GET /cmctrades/{symbol}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmctrades"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"required": true,
			"description": "Market as BTC_USDT, or BTC/USDT as two path segments",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmctrades"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "Filter by taker side; other values ignored",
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
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmctrades"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Max trades, 1-1000, default 999",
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
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmctrades"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "start_time",
			"description": "Earliest trade time, ms timestamp or date; 0 means none",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_time",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmctrades"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "end_time",
			"description": "Latest trade time, ms timestamp or date; 0 means none",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end_time",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Cmctrades"
					]
				}
			}
		},
		{
			"displayName": "GET /markets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Markets"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "spot or pool only; omitted returns both",
			"default": "spot",
			"type": "options",
			"options": [
				{
					"name": "Spot",
					"value": "spot"
				},
				{
					"name": "Pool",
					"value": "pool"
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
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Markets"
					]
				}
			}
		},
		{
			"displayName": "GET /trades",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"Trades"
					]
				}
			}
		},
		{
			"displayName": "Market",
			"name": "market",
			"required": true,
			"description": "Market or pool id from /markets",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "market",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"Trades"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "Trade id; returns trades after it, else oldest trades",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"Trades"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/snapshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Orders Snapshot"
					]
				}
			}
		},
		{
			"displayName": "Market",
			"name": "market",
			"required": true,
			"description": "Market id from /markets",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "market",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Orders Snapshot"
					]
				}
			}
		},
		{
			"displayName": "GET /pairs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Pairs"
					]
				}
			}
		},
		{
			"displayName": "GET /ticker/{symbol}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Ticker"
					]
				}
			}
		},
		{
			"displayName": "Symbol",
			"name": "symbol",
			"required": true,
			"description": "Market as BTC_USDT, or BTC/USDT as two path segments",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Ticker"
					]
				}
			}
		},
		{
			"displayName": "GET /tickers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Tickers"
					]
				}
			}
		},
		{
			"displayName": "GET /orderbook",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Orderbook"
					]
				}
			}
		},
		{
			"displayName": "Ticker ID",
			"name": "ticker_id",
			"required": true,
			"description": "Market, e.g. BTC_USDT or BTC/USDT",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ticker_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Orderbook"
					]
				}
			}
		},
		{
			"displayName": "Depth",
			"name": "depth",
			"description": "Total levels, half per side; default 100, max 1000",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "depth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Supplementary Endpoints"
					],
					"operation": [
						"GET Orderbook"
					]
				}
			}
		},
];
