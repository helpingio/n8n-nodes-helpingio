import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class HelpingIoApi implements ICredentialType {
	name = 'helpingIoApi';

	displayName = 'helping.io API';

	icon: Icon = { light: 'file:helpingio.svg', dark: 'file:helpingio.dark.svg' };

	documentationUrl = 'https://docs.helping.io/getting-started/authentication/';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description: 'An API key from app.helping.io, starting with sk_',
		},
		{
			displayName: 'Base URL',
			name: 'url',
			type: 'string',
			default: 'https://api.helping.io/v1',
			description: 'Leave as is unless you were given another address',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.url}}',
			url: '/models',
		},
	};
}
