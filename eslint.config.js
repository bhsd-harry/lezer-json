import config, {browser, browserES10, reDoS, getOxlintConfig} from '@bhsd/code-standard';

const oxlintConfig = getOxlintConfig([
	{
		ignores: ['**/*.js'],
	},
	...config,
	...reDoS,
	browser,
	{
		files: ['src/*.ts'],
		rules: browserES10.rules,
	},
]);

export default oxlintConfig;
