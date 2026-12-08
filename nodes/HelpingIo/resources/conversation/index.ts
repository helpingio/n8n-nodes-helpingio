import type { INodeProperties } from 'n8n-workflow';

const showOnlyForConversations = {
	resource: ['conversation'],
};

export const conversationDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: showOnlyForConversations },
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Create a conversation',
				description: 'Start a conversation to send turns to by its ID',
				// n8n sends no body for an empty object, and the API needs a JSON body.
				routing: { request: { method: 'POST', url: '/conversations', body: { metadata: {} } } },
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a conversation',
				routing: {
					request: {
						method: 'GET',
						url: '=/conversations/{{ encodeURIComponent($parameter.conversationId) }}',
					},
				},
			},
			{
				name: 'Get Items',
				value: 'getItems',
				action: 'Get the messages of a conversation',
				description: 'List the messages and tool calls of a conversation, in order',
				routing: {
					request: {
						method: 'GET',
						url: '=/conversations/{{ encodeURIComponent($parameter.conversationId) }}/items',
						qs: { order: 'asc' },
					},
					output: { postReceive: [{ type: 'rootProperty', properties: { property: 'data' } }] },
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete a conversation',
				description: 'Delete a conversation; its content is erased 30 days later',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/conversations/{{ encodeURIComponent($parameter.conversationId) }}',
					},
				},
			},
		],
		default: 'create',
	},
	{
		displayName: 'Conversation ID',
		name: 'conversationId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'conv_...',
		displayOptions: { show: { ...showOnlyForConversations, operation: ['get', 'getItems', 'delete'] } },
	},
];
