import {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	NodeOperationError,
} from 'n8n-workflow';

export class MoscowSchool implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Moscow School',
		name: 'moscowSchool',
		icon: 'file:moscowSchool.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with Moscow School System API',
		defaults: {
			name: 'Moscow School',
		},
		inputs: ['main'] as any,
		outputs: ['main'] as any,
		credentials: [
			{
				name: 'moscowSchoolApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Student Info',
						value: 'studentInfo',
					},
					{
						name: 'Schedule',
						value: 'schedule',
					},
					{
						name: 'Homework',
						value: 'homework',
					},
					{
						name: 'Marks',
						value: 'marks',
					},
					{
						name: 'Notifications',
						value: 'notifications',
					},
				],
				default: 'studentInfo',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['studentInfo'],
					},
				},
				options: [
					{
						name: 'Get',
						value: 'get',
					},
				],
				default: 'get',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['schedule'],
					},
				},
				options: [
					{
						name: 'Get Daily',
						value: 'getDaily',
					},
					{
						name: 'Get Weekly',
						value: 'getWeekly',
					},
				],
				default: 'getDaily',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['homework'],
					},
				},
				options: [
					{
						name: 'Get By Date',
						value: 'getByDate',
					},
					{
						name: 'Get Pending',
						value: 'getPending',
					},
				],
				default: 'getByDate',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['marks'],
					},
				},
				options: [
					{
						name: 'Get By Date Range',
						value: 'getByDateRange',
					},
					{
						name: 'Get Recent',
						value: 'getRecent',
					},
				],
				default: 'getByDateRange',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['notifications'],
					},
				},
				options: [
					{
						name: 'Get',
						value: 'get',
					},
				],
				default: 'get',
			},
			// Date parameters
			{
				displayName: 'Date',
				name: 'date',
				type: 'dateTime',
				displayOptions: {
					show: {
						resource: ['schedule'],
						operation: ['getDaily'],
					},
				},
				default: '',
				description: 'Date for the schedule',
			},
			{
				displayName: 'From Date',
				name: 'fromDate',
				type: 'dateTime',
				displayOptions: {
					show: {
						resource: ['homework', 'marks'],
					},
				},
				default: '',
				description: 'Start date for the range',
			},
			{
				displayName: 'To Date',
				name: 'toDate',
				type: 'dateTime',
				displayOptions: {
					show: {
						resource: ['homework', 'marks'],
					},
				},
				default: '',
				description: 'End date for the range',
			},
			// Additional Student ID parameter (optional override)
			{
				displayName: 'Override Student ID',
				name: 'studentIdOverride',
				type: 'string',
				displayOptions: {
					show: {
						resource: ['schedule', 'homework', 'marks', 'notifications'],
					},
				},
				default: '',
				description: 'Override Student ID (leave empty to use credential default)',
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const resource = this.getNodeParameter('resource', i) as string;
				const operation = this.getNodeParameter('operation', i) as string;

				let responseData: any;

				if (resource === 'studentInfo') {
					responseData = await MoscowSchool.getStudentInfo(this, i);
				} else if (resource === 'schedule') {
					responseData = await MoscowSchool.getSchedule(this, operation, i);
				} else if (resource === 'homework') {
					responseData = await MoscowSchool.getHomework(this, operation, i);
				} else if (resource === 'marks') {
					responseData = await MoscowSchool.getMarks(this, operation, i);
				} else if (resource === 'notifications') {
					responseData = await MoscowSchool.getNotifications(this, i);
				}

				returnData.push({
					json: responseData,
				});
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: (error as Error).message } });
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}

	private static async getStudentInfo(context: IExecuteFunctions, itemIndex: number): Promise<any> {
		const response = await context.helpers.requestWithAuthentication.call(
			context,
			'moscowSchoolApi',
			{
				method: 'GET',
				url: '/v3/userinfo',
			},
		);
		return response;
	}

	private static async getSchedule(context: IExecuteFunctions, operation: string, itemIndex: number): Promise<any> {
		const credentials = await context.getCredentials('moscowSchoolApi');
		const studentIdOverride = context.getNodeParameter('studentIdOverride', itemIndex) as string;
		
		// Use override if provided, otherwise use credential student ID
		const studentIdToUse = studentIdOverride || credentials.studentId;

		if (!studentIdToUse) {
			throw new NodeOperationError(context.getNode(), 'Student ID is required for schedule operations. Please set it in credentials or use the override parameter.');
		}

		let url = '';
		let headers: any = {
			'Auth-Token': credentials.token,
			'X-Mes-Subsystem': 'familyweb',
		};

		if (operation === 'getDaily') {
			const date = context.getNodeParameter('date', itemIndex) as string;
			const formattedDate = new Date(date).toISOString().split('T')[0];
			url = `/api/family/web/v1/schedule?student_id=${studentIdToUse}&date=${formattedDate}`;
		} else if (operation === 'getWeekly') {
			// Get current week dates
			const today = new Date();
			const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
			const endOfWeek = new Date(today.setDate(today.getDate() - today.getDay() + 6));
			
			const startDate = startOfWeek.toISOString().split('T')[0];
			const endDate = endOfWeek.toISOString().split('T')[0];
			url = `/api/family/web/v1/schedule?student_id=${studentIdToUse}&from=${startDate}&to=${endDate}`;
		}

		const response = await context.helpers.request({
			method: 'GET',
			url,
			headers,
			baseURL: 'https://school.mos.ru',
		});

		return response;
	}

	private static async getHomework(context: IExecuteFunctions, operation: string, itemIndex: number): Promise<any> {
		const credentials = await context.getCredentials('moscowSchoolApi');
		const studentIdOverride = context.getNodeParameter('studentIdOverride', itemIndex) as string;
		
		// Use override if provided, otherwise use credential student ID
		const studentIdToUse = studentIdOverride || credentials.studentId;

		if (!studentIdToUse) {
			throw new NodeOperationError(context.getNode(), 'Student ID is required for homework operations. Please set it in credentials or use the override parameter.');
		}

		let url = '';
		let headers: any = {
			'Auth-Token': credentials.token,
			'X-Mes-Subsystem': 'familyweb',
		};

		if (operation === 'getByDate') {
			const fromDate = context.getNodeParameter('fromDate', itemIndex) as string;
			const toDate = context.getNodeParameter('toDate', itemIndex) as string;
			
			const fromFormatted = new Date(fromDate).toISOString().split('T')[0];
			const toFormatted = new Date(toDate).toISOString().split('T')[0];
			
			url = `/api/family/web/v1/homeworks?student_id=${studentIdToUse}&from=${fromFormatted}&to=${toFormatted}`;
		} else if (operation === 'getPending') {
			// Get homework for the next 7 days
			const today = new Date();
			const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
			
			const fromFormatted = today.toISOString().split('T')[0];
			const toFormatted = nextWeek.toISOString().split('T')[0];
			
			url = `/api/family/web/v1/homeworks?student_id=${studentIdToUse}&from=${fromFormatted}&to=${toFormatted}`;
		}

		const response = await context.helpers.request({
			method: 'GET',
			url,
			headers,
			baseURL: 'https://school.mos.ru',
		});

		// Filter for pending homework if operation is getPending
		if (operation === 'getPending' && response.payload) {
			response.payload = response.payload.filter((hw: any) => !hw.is_done);
		}

		return response;
	}

	private static async getMarks(context: IExecuteFunctions, operation: string, itemIndex: number): Promise<any> {
		const credentials = await context.getCredentials('moscowSchoolApi');
		const studentIdOverride = context.getNodeParameter('studentIdOverride', itemIndex) as string;
		
		// Use override if provided, otherwise use credential student ID
		const studentIdToUse = studentIdOverride || credentials.studentId;

		if (!studentIdToUse) {
			throw new NodeOperationError(context.getNode(), 'Student ID is required for marks operations. Please set it in credentials or use the override parameter.');
		}

		let url = '';
		let headers: any = {
			'Auth-Token': credentials.token,
			'X-Mes-Subsystem': 'familyweb',
		};

		if (operation === 'getByDateRange') {
			const fromDate = context.getNodeParameter('fromDate', itemIndex) as string;
			const toDate = context.getNodeParameter('toDate', itemIndex) as string;
			
			const fromFormatted = new Date(fromDate).toISOString().split('T')[0];
			const toFormatted = new Date(toDate).toISOString().split('T')[0];
			
			url = `/api/family/web/v1/marks?student_id=${studentIdToUse}&from=${fromFormatted}&to=${toFormatted}`;
		} else if (operation === 'getRecent') {
			// Get marks for the last 30 days
			const today = new Date();
			const lastMonth = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
			
			const fromFormatted = lastMonth.toISOString().split('T')[0];
			const toFormatted = today.toISOString().split('T')[0];
			
			url = `/api/family/web/v1/marks?student_id=${studentIdToUse}&from=${fromFormatted}&to=${toFormatted}`;
		}

		const response = await context.helpers.request({
			method: 'GET',
			url,
			headers,
			baseURL: 'https://school.mos.ru',
		});

		return response;
	}

	private static async getNotifications(context: IExecuteFunctions, itemIndex: number): Promise<any> {
		const credentials = await context.getCredentials('moscowSchoolApi');
		const studentIdOverride = context.getNodeParameter('studentIdOverride', itemIndex) as string;
		
		// Use override if provided, otherwise use credential student ID
		const studentIdToUse = studentIdOverride || credentials.studentId;

		if (!studentIdToUse) {
			throw new NodeOperationError(context.getNode(), 'Student ID is required for notifications operations. Please set it in credentials or use the override parameter.');
		}

		const headers = {
			'Auth-Token': credentials.token,
			'Profile-Id': studentIdToUse,
			'x-mes-subsystem': 'familymp',
		};

		const response = await context.helpers.request({
			method: 'GET',
			url: `/api/family/mobile/v1/notifications/search?student_id=${studentIdToUse}`,
			headers,
			baseURL: 'https://school.mos.ru',
		});

		return response;
	}
}