import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { conversationDescription } from './resources/conversation';
import { modelDescription } from './resources/model';
import { responseDescription } from './resources/response';

export class HelpingIo implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'helping.io',
		name: 'helpingIo',
		icon: { light: 'file:helpingio.svg', dark: 'file:helpingio.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Send a turn to a model on helping.io. The conversation and each user’s memory are kept for you, so a workflow sends only the new message.',
		defaults: {
			name: 'helping.io',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'helpingIoApi', required: true }],
		requestDefaults: {
			baseURL: '={{$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Response', value: 'response' },
					{ name: 'Conversation', value: 'conversation' },
					{ name: 'Model', value: 'model' },
				],
				default: 'response',
			},
			...responseDescription,
			...conversationDescription,
			...modelDescription,
		],
	};
}
