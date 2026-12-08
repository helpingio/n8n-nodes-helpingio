import type { INodeProperties } from 'n8n-workflow';
import { responseCreateDescription } from './create';
import { addOutputText } from './text';

const showOnlyForResponses = {
	resource: ['response'],
};

export const responseDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: showOnlyForResponses,
		},
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Send a message to a model',
				description: 'Send a turn and get the model’s answer',
				routing: {
					request: {
						method: 'POST',
						url: '/responses',
					},
					output: {
						postReceive: [addOutputText],
					},
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a response',
				description: 'Read a stored response again',
				routing: {
					request: {
						method: 'GET',
						url: '=/responses/{{ encodeURIComponent($parameter.responseId) }}',
					},
					output: {
						postReceive: [addOutputText],
					},
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete a response',
				description: 'Delete a stored response; its content is erased 30 days later',
				routing: {
					request: {
						method: 'DELETE',
						url: '=/responses/{{ encodeURIComponent($parameter.responseId) }}',
					},
				},
			},
		],
		default: 'create',
	},
	{
		displayName: 'Response ID',
		name: 'responseId',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'resp_...',
		displayOptions: {
			show: { ...showOnlyForResponses, operation: ['get', 'delete'] },
		},
	},
	...responseCreateDescription,
];
