import {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class MoscowSchoolApi implements ICredentialType {
	name = 'moscowSchoolApi';
	displayName = 'Moscow School API';
	documentationUrl = 'https://school.mos.ru';
	properties: INodeProperties[] = [
		{
			displayName: 'Authentication Token',
			name: 'token',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			description: 'JWT token from Moscow School System',
			required: true,
		},
		{
			displayName: 'Student ID',
			name: 'studentId',
			type: 'string',
			default: '',
			description: 'Student ID for the child you want to access data for',
			required: true,
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.token}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://school.mos.ru',
			url: '/v3/userinfo',
		},
	};
}