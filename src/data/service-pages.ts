export type ServicePage = {
	slug: string;
	title: string;
	seoTitle: string;
	description: string;
	intro: string;
	benefits: string[];
	deliverables: string[];
	faq: Array<{
		question: string;
		answer: string;
	}>;
};

export const servicePages: ServicePage[] = [
	{
		slug: 'business-services',
		title: 'Business Services',
		seoTitle: 'Business Registration and Company Administration Services in Guyana',
		description:
			'Business registration, annual returns and company administration support for clients in Guyana who need official records kept current.',
		intro:
			'Use this service when you need help forming a business, updating company records or staying current with annual-return and statutory administration requirements.',
		benefits: [
			'Keeps company information aligned with current addresses, officers and ownership records',
			'Reduces the risk of missed annual returns and delayed company updates',
			'Gives owners a straightforward path through business registration and ongoing administration',
		],
		deliverables: [
			'Business registration and incorporation support',
			'Annual returns',
			'Beneficial ownership updates',
			'Notices of change of address, director or secretary',
			'Resolutions and share certificates',
		],
		faq: [
			{
				question: 'Who is this service for?',
				answer: 'It suits new and existing businesses that need help with registration, annual returns, changes to company records and related statutory administration.',
			},
			{
				question: 'Can this help after a business structure change?',
				answer: 'Yes. The service covers updates such as changes to address, directors, secretaries and beneficial ownership records.',
			},
		],
	},
	{
		slug: 'gra-services',
		title: 'GRA Services',
		seoTitle: 'GRA Services in Guyana for VAT, PAYE, TIN and Tax Filing Support',
		description:
			'GRA-related support for VAT registration and returns, PAYE submissions, TIN work, revenue licences and tax preparation in Guyana.',
		intro:
			'This service is for individuals and businesses that need practical support with GRA filings, eServices preparation and recurring tax obligations.',
		benefits: [
			'Creates a cleaner process for VAT, PAYE and general tax administration',
			'Helps reduce last-minute pressure around GRA deadlines and supporting documents',
			'Improves readiness for submissions through GRA eServices',
		],
		deliverables: [
			'Tax preparation and filing support',
			'PAYE Form 5 and annual Form 2 support',
			'VAT registration and VAT return support',
			'TIN applications, certificates and updates',
			'Revenue licence assistance and payment follow-up',
		],
		faq: [
			{
				question: 'Does this include VAT registration and returns?',
				answer: 'Yes. The service includes support for VAT registration, return preparation and related GRA follow-through.',
			},
			{
				question: 'Can you help with PAYE and TIN issues as well?',
				answer: 'Yes. PAYE support, including Form 5 and annual Form 2 preparation, and TIN applications or updates are part of this service category.',
			},
		],
	},
	{
		slug: 'nis-services',
		title: 'NIS Services',
		seoTitle: 'NIS Services in Guyana for Registration, Schedules and Contributions',
		description:
			'NIS registration, schedule preparation and contribution support for employers and employees who need recurring compliance help in Guyana.',
		intro:
			'This service helps employers and employees stay current with NIS registration, schedule preparation and contribution-related administration.',
		benefits: [
			'Keeps employer and employee NIS registration work structured',
			'Helps recurring schedule and contribution tasks stay visible',
			'Reduces the chance of NIS administration being left until payroll pressure builds',
		],
		deliverables: [
			'Employer NIS registration',
			'Employee NIS registration',
			'NIS schedule preparation',
			'Contribution payment support',
			'General NIS compliance follow-up',
		],
		faq: [
			{
				question: 'Can you support both employer and employee registration?',
				answer: 'Yes. The service includes registration support for both employers and employees.',
			},
			{
				question: 'Is ongoing contribution support included?',
				answer: 'Yes. NIS schedule preparation and contribution payment support are part of the service.',
			},
		],
	},
	{
		slug: 'legal-services',
		title: 'Legal Services',
		seoTitle: 'Power of Attorney and Business Documentation Support in Guyana',
		description:
			'Focused support for power of attorney and related documentation needs connected to business administration in Guyana.',
		intro:
			'Use this service when a filing, registration or business-administration matter also requires power-of-attorney support or formal documentation.',
		benefits: [
			'Keeps documentation work connected to the wider accounting and company-administration process',
			'Provides a straightforward route for power-of-attorney support when required',
			'Helps clients avoid splitting one administrative issue across multiple providers',
		],
		deliverables: ['Power of attorney preparation support'],
		faq: [
			{
				question: 'Is this a full legal practice page?',
				answer: 'No. It is a focused service page for the documentation support listed by the firm, currently centred on power-of-attorney needs.',
			},
			{
				question: 'Can it be bundled with company administration support?',
				answer: 'Yes. It works alongside business-services support when documentation overlaps with company-registration or administration needs.',
			},
		],
	},
];
