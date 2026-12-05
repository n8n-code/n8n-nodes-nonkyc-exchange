import type { INodeProperties } from 'n8n-workflow';

export const accountPrivateDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					]
				}
			},
			"options": [
				{
					"name": "GET Balances",
					"value": "GET Balances",
					"action": "Get Balances",
					"description": "Returns your available, pending and held balance per listed asset.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/balances"
						}
					}
				},
				{
					"name": "GET Getdepositaddress",
					"value": "GET Getdepositaddress",
					"action": "Get Deposit Address",
					"description": "Returns your deposit address for an asset, assigning one on first request.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/getdepositaddress/{{$parameter[\"ticker\"]}}"
						}
					}
				},
				{
					"name": "POST Createorder",
					"value": "POST Createorder",
					"action": "Create Order",
					"description": "Places a limit or market order.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createorder"
						}
					}
				},
				{
					"name": "Cancel Order",
					"value": "Cancel Order",
					"action": "Cancel Order",
					"description": "Cancels one of your open orders by order id or userProvidedId.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/cancelorder"
						}
					}
				},
				{
					"name": "POST Cancelallorders",
					"value": "POST Cancelallorders",
					"action": "Cancel All Orders",
					"description": "Cancels all your open orders in one market, or one side of it.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/cancelallorders"
						}
					}
				},
				{
					"name": "Create Withdrawal",
					"value": "Create Withdrawal",
					"action": "Create Withdrawal",
					"description": "Requests a withdrawal; the API key must have an IP allow-list.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/createwithdrawal"
						}
					}
				},
				{
					"name": "Get Deposits",
					"value": "Get Deposits",
					"action": "List Deposits",
					"description": "Returns your deposits, newest first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/getdeposits"
						}
					}
				},
				{
					"name": "Get Withdrawals",
					"value": "Get Withdrawals",
					"action": "List Withdrawals",
					"description": "Returns your withdrawals, newest first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/getwithdrawals"
						}
					}
				},
				{
					"name": "Get Order",
					"value": "Get Order",
					"action": "Get Order",
					"description": "Returns one of your orders, open or closed.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/getorder/{{$parameter[\"orderId\"]}}"
						}
					}
				},
				{
					"name": "Get Orders",
					"value": "Get Orders",
					"action": "List Orders",
					"description": "Returns your orders, newest first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/account/orders"
						}
					}
				},
				{
					"name": "GET Account Trades",
					"value": "GET Account Trades",
					"action": "List Trades",
					"description": "Returns your spot and/or pool trades, newest first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/account/trades"
						}
					}
				},
				{
					"name": "Get Tradingfees",
					"value": "Get Tradingfees",
					"action": "Get Trading Fees",
					"description": "Returns your current maker and taker fee rates in percent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tradingfees"
						}
					}
				},
				{
					"name": "Get Getorderwithtrades Order ID",
					"value": "Get Getorderwithtrades Order ID",
					"action": "Get Order With Trades",
					"description": "Returns one of your orders, open or closed, with the trades that filled it.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/getorderwithtrades/{{$parameter[\"orderId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /balances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Balances"
					]
				}
			}
		},
		{
			"displayName": "Tickerlist",
			"name": "tickerlist",
			"description": "Comma-separated tickers, e.g. BTC,USDT; default all assets",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "tickerlist",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Balances"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Balances"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Balances"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Balances"
					]
				}
			}
		},
		{
			"displayName": "GET /getdepositaddress/{ticker}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Getdepositaddress"
					]
				}
			}
		},
		{
			"displayName": "Ticker",
			"name": "ticker",
			"required": true,
			"description": "Asset ticker, e.g. BTC; parent tickers need a network ticker",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Getdepositaddress"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Getdepositaddress"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Getdepositaddress"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Getdepositaddress"
					]
				}
			}
		},
		{
			"displayName": "POST /createorder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Symbol",
			"name": "symbol",
			"type": "string",
			"default": "",
			"description": "Market symbol, e.g. BTC/USDT (BTC_USDT also accepted)",
			"routing": {
				"send": {
					"property": "symbol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Side",
			"name": "side",
			"type": "options",
			"default": "buy",
			"description": "buy or sell",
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
					"property": "side",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "limit",
			"description": "limit or market, default limit",
			"options": [
				{
					"name": "Limit",
					"value": "limit"
				},
				{
					"name": "Market",
					"value": "market"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quantity",
			"name": "quantity",
			"type": "string",
			"default": "",
			"description": "Order quantity in base asset, decimal string",
			"routing": {
				"send": {
					"property": "quantity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"displayName": "Price",
			"name": "price",
			"type": "string",
			"default": "",
			"description": "Limit price, decimal string; required for limit orders",
			"routing": {
				"send": {
					"property": "price",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"displayName": "User Provided ID",
			"name": "userProvidedId",
			"type": "string",
			"default": "",
			"description": "Your unique order id; generated if omitted",
			"routing": {
				"send": {
					"property": "userProvidedId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"displayName": "Strict Validate",
			"name": "strictValidate",
			"type": "boolean",
			"default": true,
			"description": "true rejects excess decimals instead of truncating; default false",
			"routing": {
				"send": {
					"property": "strictValidate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Createorder"
					]
				}
			}
		},
		{
			"displayName": "POST /cancelorder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Cancel Order"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "",
			"description": "Order id or userProvidedId; trigger orders by order id",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Cancel Order"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "standard",
			"description": "standard or stop (trigger order), default standard",
			"options": [
				{
					"name": "Standard",
					"value": "standard"
				},
				{
					"name": "Stop",
					"value": "stop"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Cancel Order"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Cancel Order"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Cancel Order"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Cancel Order"
					]
				}
			}
		},
		{
			"displayName": "POST /cancelallorders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Cancelallorders"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Symbol",
			"name": "symbol",
			"type": "string",
			"default": "",
			"description": "Market symbol, e.g. BTC/USDT",
			"routing": {
				"send": {
					"property": "symbol",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Cancelallorders"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Side",
			"name": "side",
			"type": "options",
			"default": "all",
			"description": "all, buy or sell",
			"options": [
				{
					"name": "All",
					"value": "all"
				},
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
					"property": "side",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Cancelallorders"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Cancelallorders"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Cancelallorders"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"POST Cancelallorders"
					]
				}
			}
		},
		{
			"displayName": "POST /createwithdrawal",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Create Withdrawal"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ticker",
			"name": "ticker",
			"type": "string",
			"default": "",
			"description": "Asset ticker, e.g. BTC; parent tickers need a network ticker",
			"routing": {
				"send": {
					"property": "ticker",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Create Withdrawal"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Quantity",
			"name": "quantity",
			"type": "string",
			"default": "",
			"description": "Amount to withdraw, decimal string",
			"routing": {
				"send": {
					"property": "quantity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Create Withdrawal"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Address",
			"name": "address",
			"type": "string",
			"default": "",
			"description": "Destination address, valid for the asset",
			"routing": {
				"send": {
					"property": "address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Create Withdrawal"
					]
				}
			}
		},
		{
			"displayName": "Paymentid",
			"name": "paymentid",
			"type": "string",
			"default": "",
			"description": "Payment id or memo, if the asset uses one",
			"routing": {
				"send": {
					"property": "paymentid",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Create Withdrawal"
					]
				}
			}
		},
		{
			"displayName": "Quantityistotal",
			"name": "quantityistotal",
			"type": "options",
			"default": 0,
			"description": "1 = fee is deducted from quantity; default 0",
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
					"property": "quantityistotal",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Create Withdrawal"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Create Withdrawal"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Create Withdrawal"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Create Withdrawal"
					]
				}
			}
		},
		{
			"displayName": "GET /getdeposits",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Deposits"
					]
				}
			}
		},
		{
			"displayName": "Ticker",
			"name": "ticker",
			"description": "Asset ticker, e.g. BTC",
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
						"Account Private"
					],
					"operation": [
						"Get Deposits"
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
						"Account Private"
					],
					"operation": [
						"Get Deposits"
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
						"Account Private"
					],
					"operation": [
						"Get Deposits"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "Only deposits created after this time, ms",
			"default": 0,
			"type": "number",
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
						"Account Private"
					],
					"operation": [
						"Get Deposits"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Deposits"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Deposits"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Deposits"
					]
				}
			}
		},
		{
			"displayName": "GET /getwithdrawals",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Withdrawals"
					]
				}
			}
		},
		{
			"displayName": "Ticker",
			"name": "ticker",
			"description": "Asset ticker, e.g. BTC",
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
						"Account Private"
					],
					"operation": [
						"Get Withdrawals"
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
						"Account Private"
					],
					"operation": [
						"Get Withdrawals"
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
						"Account Private"
					],
					"operation": [
						"Get Withdrawals"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "Only withdrawals requested after this time, ms",
			"default": 0,
			"type": "number",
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
						"Account Private"
					],
					"operation": [
						"Get Withdrawals"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Withdrawals"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Withdrawals"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Withdrawals"
					]
				}
			}
		},
		{
			"displayName": "GET /getorder/{orderId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Order"
					]
				}
			}
		},
		{
			"displayName": "Order ID",
			"name": "orderId",
			"required": true,
			"description": "Order id or userProvidedId",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Order"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Order"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Order"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Order"
					]
				}
			}
		},
		{
			"displayName": "GET /account/orders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "Market",
			"name": "market",
			"description": "Market symbol, e.g. BTC/USDT",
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
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "Standard: active, filled, cancelled, all; trigger: active, triggered, cancelled. Default active",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "standard or trigger, default standard",
			"default": "standard",
			"type": "options",
			"options": [
				{
					"name": "Standard",
					"value": "standard"
				},
				{
					"name": "Trigger",
					"value": "trigger"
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
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "Side",
			"name": "side",
			"description": "buy or sell; default both",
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
					"property": "side",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "Asset",
			"name": "asset",
			"description": "Asset ticker on either side, e.g. BTC",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "asset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "Only orders created at or after this time, ms",
			"default": 0,
			"type": "number",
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
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "period",
			"description": "Last 7, 30 or 90 days; default all",
			"default": 7,
			"type": "options",
			"options": [
				{
					"name": "7",
					"value": 7
				},
				{
					"name": "30",
					"value": 30
				},
				{
					"name": "90",
					"value": 90
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Max items, default 80, max 3000",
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
						"Account Private"
					],
					"operation": [
						"Get Orders"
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
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Orders"
					]
				}
			}
		},
		{
			"displayName": "GET /account/trades",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "Market",
			"name": "market",
			"description": "Market or pool symbol, e.g. BTC/USDT",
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
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "spot, pool or all; default spot",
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
				},
				{
					"name": "All",
					"value": "all"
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
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "Side",
			"name": "side",
			"description": "buy, sell or all; default all",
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
				},
				{
					"name": "All",
					"value": "all"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "side",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "Asset",
			"name": "asset",
			"description": "Asset ticker on either side, e.g. BTC",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "asset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "Only trades at or after this time, ms",
			"default": 0,
			"type": "number",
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
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "period",
			"description": "Last 7, 30 or 90 days; default all",
			"default": 7,
			"type": "options",
			"options": [
				{
					"name": "7",
					"value": 7
				},
				{
					"name": "30",
					"value": 30
				},
				{
					"name": "90",
					"value": 90
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Max items, default 80, max 500",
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
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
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
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"GET Account Trades"
					]
				}
			}
		},
		{
			"displayName": "GET /tradingfees",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Tradingfees"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Tradingfees"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Tradingfees"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Tradingfees"
					]
				}
			}
		},
		{
			"displayName": "GET /getorderwithtrades/{orderId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Getorderwithtrades Order ID"
					]
				}
			}
		},
		{
			"displayName": "Order ID",
			"name": "orderId",
			"required": true,
			"description": "Order id or userProvidedId",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Getorderwithtrades Order ID"
					]
				}
			}
		},
		{
			"displayName": "X API KEY (Header)",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "An API key is a code that is generated for your account",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-KEY": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Getorderwithtrades Order ID"
					]
				}
			}
		},
		{
			"displayName": "X API NONCE (Header)",
			"name": "security_nonce",
			"type": "string",
			"default": "",
			"description": "Current time in ms, unique per request",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-NONCE": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Getorderwithtrades Order ID"
					]
				}
			}
		},
		{
			"displayName": "X API SIGN (Header)",
			"name": "security_signature",
			"type": "string",
			"default": "",
			"description": "Sha256 signature of apiKey+request_url+request_body(post requests)+nonce",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"X-API-SIGN": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Account Private"
					],
					"operation": [
						"Get Getorderwithtrades Order ID"
					]
				}
			}
		},
];
