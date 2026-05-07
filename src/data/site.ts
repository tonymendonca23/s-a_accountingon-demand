export type ContactLink = {
	label: string;
	value: string;
	href: string;
};

export type ServiceCategory = {
	title: string;
	description: string;
	badge: string;
	href?: string;
	items: string[];
};

export type Stat = {
	value: string;
	label: string;
};

export type ProcessStep = {
	title: string;
	description: string;
};

export type NavItem = {
	label: string;
	href: string;
};

export type AudiencePoint = {
	title: string;
	description: string;
};

export type Testimonial = {
	quote: string;
	name: string;
	role: string;
};

export type CadenceItem = {
	period: string;
	title: string;
	description: string;
	items: string[];
};

export type InsightPillar = {
	title: string;
	description: string;
	metric: string;
};

export const siteData = {
	company: {
		name: 'S A Accounting On Demand',
		shortName: 'SA Accounting',
		tagline: 'Guyana-focused accounting support that keeps your filings, payroll and company records current.',
		description:
			'S A Accounting On Demand supports individuals and businesses in Guyana with practical help for GRA filings, NIS administration, payroll preparation, tax work and company record updates.',
		location:
			'Serving individuals, small-scale businesses, large-scale businesses and companies that need help with GRA eServices, NIS schedules, VAT work, PAYE obligations and statutory administration.',
	},
	hero: {
		eyebrow: 'Guyana Accounting And Compliance Support',
		title: 'Stay current with GRA, NIS, payroll and company filings.',
		subtitle:
			'From TIN applications and VAT registration to PAYE Form 5 support, annual Form 2 preparation, NIS schedules and annual returns, we help you keep obligations moving without the last-minute scramble.',
		primaryCta: {
			label: 'Talk To SA Accounting',
			href: '#contact',
		},
		secondaryCta: {
			label: 'Explore Services',
			href: '#services',
		},
		highlights: ['GRA-ready support', 'NIS and payroll follow-through', 'Company records kept current'],
	},
	navigation: [
		{ label: 'About', href: '#about' },
		{ label: 'Services', href: '#services' },
		{ label: 'Process', href: '#process' },
		{ label: 'Contact', href: '#contact' },
	] satisfies NavItem[],
	stats: [
		{ value: 'GRA + NIS', label: 'Support built around the agencies most clients deal with' },
		{ value: 'Monthly to annual', label: 'From recurring payroll work to year-end filings' },
		{ value: 'TIN to annual returns', label: 'Practical coverage across setup, tax and company admin' },
	] satisfies Stat[],
	insightPillars: [
		{
			title: 'Tax calendar visibility',
			description: 'Know which obligations are monthly, which are annual and what has to be prepared before the deadline arrives.',
			metric: 'GRA deadline tracking',
		},
		{
			title: 'Submission-ready records',
			description: 'Prepare payroll files, supporting documents and registration updates before they reach GRA eServices or NIS.',
			metric: 'eServices readiness',
		},
		{
			title: 'Company record control',
			description: 'Keep TIN details, address changes, director updates and annual-return work organised as the business evolves.',
			metric: 'Clear admin trail',
		},
	] satisfies InsightPillar[],
	audiencePoints: [
		{
			title: 'For individuals',
			description: 'Get help with TIN applications or updates, tax paperwork and personal or sole-trader administration when the process feels unclear.',
		},
		{
			title: 'For small-scale businesses',
			description: 'Stay on top of PAYE, VAT, NIS schedules and everyday compliance tasks without building a full in-house finance team.',
		},
		{
			title: 'For large-scale businesses',
			description: 'Strengthen payroll control, recurring filing discipline and finance administration as your staff count and reporting pressure grow.',
		},
		{
			title: 'For companies',
			description: 'Keep annual returns, beneficial ownership updates, director changes and registered records current without losing track of the paperwork.',
		},
	] satisfies AudiencePoint[],
	serviceCategories: [
		{
			title: 'Business Services',
			description: 'Company registration and administration support that keeps official business records current.',
			badge: 'BS',
			href: '/services/business-services/',
			items: [
				'Business registration and company incorporation',
				'Annual returns',
				'Beneficial ownership updates',
				'Financial statement support',
				'Notice of change of address, director or secretary',
				'Resolutions',
				'Share certificates',
			],
		},
		{
			title: 'GRA Services',
			description: 'Tax support around TIN work, GRA eServices filings, VAT, PAYE and revenue-related obligations.',
			badge: 'GRA',
			href: '/services/gra-services/',
			items: [
				'Tax preparation and return support',
				'PAYE Form 5 and annual Form 2 support',
				'VAT registration and VAT return support',
				'TIN applications, certificates and updates',
				'Revenue licence assistance',
				'Payment and compliance follow-up',
			],
		},
		{
			title: 'NIS Services',
			description: 'Registration, schedule preparation and contribution support for employers and employees.',
			badge: 'NIS',
			href: '/services/nis-services/',
			items: [
				'Employer registration',
				'Employee registration',
				'NIS schedule preparation',
				'Contribution payment support',
				'General compliance follow-up',
			],
		},
		{
			title: 'Legal Services',
			description: 'Focused documentation support when business administration needs a power of attorney.',
			badge: 'LAW',
			href: '/services/legal-services/',
			items: ['Power of attorney preparation support'],
		},
	] satisfies ServiceCategory[],
	process: [
		{
			title: 'Review the obligations',
			description: 'We identify which filings, registrations or record updates apply to you, whether the issue is VAT, PAYE, NIS or company administration.',
		},
		{
			title: 'Organise the documents',
			description: 'We sort the forms, supporting records and missing details needed for TIN work, payroll schedules, annual returns or other submissions.',
		},
		{
			title: 'Submit and keep current',
			description: 'We help you complete the immediate task and set a practical rhythm for the next monthly or annual obligation.',
		},
	] satisfies ProcessStep[],
	cadence: [
		{
			period: 'Monthly',
			title: 'Keep payroll and tax submissions on schedule',
			description: 'For employers and operators who need recurring support before deadlines start closing in.',
			items: ['PAYE Form 5 preparation', 'VAT return support', 'NIS schedules and contribution follow-up'],
		},
		{
			period: 'Quarterly',
			title: 'Review the numbers before issues compound',
			description: 'Useful when you need a catch-up review, cleaner records or support preparing for the next round of filings.',
			items: ['Tax preparation support', 'Compliance review', 'Outstanding GRA or NIS actions'],
		},
		{
			period: 'Annual',
			title: 'Close statutory filings properly',
			description: 'For year-end company obligations and record updates that keep the business file current.',
			items: ['Annual returns', 'Beneficial ownership updates', 'Director, address or secretary changes'],
		},
	] satisfies CadenceItem[],
	testimonials: [
		{
			quote: 'I need help getting VAT, PAYE and NIS obligations organised before deadlines start stacking up.',
			name: 'Common first call',
			role: 'Employer with recurring filings',
		},
		{
			quote: 'We need to update company records, deal with annual returns and stop chasing forms at the last minute.',
			name: 'Common admin pressure point',
			role: 'Company managing statutory updates',
		},
	] satisfies Testimonial[],
	contactLinks: [
		{ label: 'Phone', value: '+592-652-7513', href: 'tel:+5926527513' },
		{ label: 'Email', value: 'saaccondemand@gmail.com', href: 'mailto:saaccondemand@gmail.com' },
		{
			label: 'Facebook',
			value: '@saaccountingondemand',
			href: 'https://facebook.com',
		},
		{
			label: 'Instagram',
			value: '@sa_accountingondemand',
			href: 'https://instagram.com',
		},
	] satisfies ContactLink[],
	trustPoints: ['GRA and NIS aware', 'Plain-language communication', 'Practical compliance follow-through'],
};