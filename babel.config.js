module.exports = {
  presets: [
		['module:@react-native/babel-preset', { jsxImportSource: "nativewind" }],
		"nativewind/babel",
	],
  plugins: [
		"@babel/plugin-transform-export-namespace-from",
		[
			require.resolve('babel-plugin-module-resolver'),
			{
				root: ['./src'],
				extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
				alias: {
				'ios': './ios/',
				'android': './android/',
				'@hooks': './src/hooks',
				'@assets': './src/assets',
				'@utils': './src/utils',
				'@config': './src/config',
				'@screens': './src/screens',
				'@bottoms': './src/bottoms',
				'@components': './src/components',
				},
			},
		],
		'react-native-worklets/plugin',
  ],
};
