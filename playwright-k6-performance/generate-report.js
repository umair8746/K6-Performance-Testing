const reporter = require('k6-html-reporter');

const options = {
    jsonFile: './playwright-k6-performance/reports/results.json',
    output: './playwright-k6-performance/reports',
    title: 'K6 Dashboard Load Test Report',
    includeChecks: true,
    includeTrends: true,
    logo: '',
};

reporter.generateSummaryReport(options);
console.log('HTML report generated successfully at: playwright-k6-performance/reports/summary.html');
