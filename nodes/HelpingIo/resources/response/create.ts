import type { INodeProperties } from 'n8n-workflow';

const showOnlyForCreate = {
	operation: ['create'],
	resource: ['response'],
};

export const responseCreateDescription: INodeProperties[] = [
	{
		displayName: 'Model Name or ID',
		name: 'model',
		type: 'options',
		description:
			'The model to answer. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
		required: true,
		default: 'anthropic/claude-sonnet-5-5',
		displayOptions: { show: showOnlyForCreate },
		typeOptions: {
			loadOptions: {
				routing: {
					request: { method: 'GET', url: '/models' },
					output: {
						postReceive: [
							{ type: 'rootProperty', properties: { property: 'data' } },
							{
								type: 'setKeyValue',
								properties: { name: '={{$responseItem.id}}', value: '={{$responseItem.id}}' },
							},
							{ type: 'sort', properties: { key: 'name' } },
						],
					},
				},
			},
		},
		routing: { send: { type: 'body', property: 'model' } },
	},
	{
		displayName: 'Message',
		name: 'input',
		type: 'string',
		typeOptions: { rows: 4 },
		required: true,
		default: '',
		description: 'The new user message. Send only this turn: earlier turns are kept for you.',
		displayOptions: { show: showOnlyForCreate },
		routing: { send: { type: 'body', property: 'input' } },
	},
	{
		displayName: 'Instructions',
		name: 'instructions',
		type: 'string',
		typeOptions: { rows: 3 },
		default: '',
		description: 'How the model should behave on this turn',
		displayOptions: { show: showOnlyForCreate },
		routing: { send: { type: 'body', property: 'instructions', value: '={{ $value || undefined }}' } },
	},
	{
		displayName: 'Continue From',
		name: 'continueFrom',
		type: 'options',
		default: 'new',
		displayOptions: { show: showOnlyForCreate },
		options: [
			{ name: 'New Conversation', value: 'new' },
			{ name: 'Previous Response', value: 'previous', description: 'Continue after a response ID' },
			{ name: 'Conversation', value: 'conversation', description: 'Continue a conversation by its ID' },
		],
	},
	{
		displayName: 'Previous Response ID',
		name: 'previousResponseId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'resp_...',
		description: 'The ID of the response this turn follows, such as the ID returned by the previous turn',
		displayOptions: { show: { ...showOnlyForCreate, continueFrom: ['previous'] } },
		routing: { send: { type: 'body', property: 'previous_response_id' } },
	},
	{
		displayName: 'Conversation ID',
		name: 'conversationId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'conv_...',
		displayOptions: { show: { ...showOnlyForCreate, continueFrom: ['conversation'] } },
		routing: { send: { type: 'body', property: 'conversation' } },
	},
	{
		displayName: 'Memory ID',
		name: 'memoryId',
		type: 'string',
		default: '',
		description:
			'Remember what each user tells the model, across conversations. Use your own ID for the user, set from the first turn of a conversation.',
		displayOptions: { show: showOnlyForCreate },
		routing: { send: { type: 'body', property: 'helpingio:memory_id', value: '={{ $value || undefined }}' } },
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: showOnlyForCreate },
		options: [
			{
				displayName: 'Maximum Output Tokens',
				name: 'maxOutputTokens',
				type: 'number',
				typeOptions: { minValue: 1 },
				default: 1024,
				routing: { send: { type: 'body', property: 'max_output_tokens' } },
			},
			{
				displayName: 'Reasoning Effort',
				name: 'reasoningEffort',
				type: 'string',
				default: 'low',
				description: 'One of the model’s reasoning efforts, as listed on its model page',
				routing: { send: { type: 'body', property: 'reasoning.effort' } },
			},
		],
	},
];
