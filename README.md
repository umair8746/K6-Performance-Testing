# K6 Performance Testing Suite

A comprehensive performance testing framework combining **K6** for API load testing and **Playwright** for frontend performance testing.

## 📋 Overview

This project provides an integrated solution for testing application performance across:
- **API Load Testing** (K6)
- **Frontend Performance Testing** (Playwright)
- **Stress Testing** with configurable virtual users and stages

## 🚀 Features

- **K6 API Load Tests**: Test backend APIs under high concurrency (100+ VUs)
- **Playwright Frontend Tests**: Measure page load times under parallel browser stress
- **Multiple Test Scenarios**: Load tests, stress tests, and performance measurements
- **HTML Reporting**: Generate comprehensive HTML reports for analysis
- **Custom Metrics**: Track response times, success rates, and error counts
- **CI/CD Ready**: Easy integration with automation pipelines

## 📁 Project Structure

```
K6-Performance-Testing/
├── playwright-k6-performance/
│   ├── k6/
│   │   ├── load-test.js        # Load test with 100 VUs for 180s
│   │   └── stress-test.js      # Stress test with ramp-up/down stages
│   ├── tests/
│   │   └── performance.spec.ts # Playwright frontend tests
│   ├── reports/
│   │   └── summary.html        # Generated K6 report
│   └── runner.js               # Test execution script
├── playwright-report/          # Generated Playwright reports
├── playwright.config.ts        # Playwright configuration (10 workers)
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 🛠️ Installation

### Prerequisites
- Node.js (v18+)
- K6 CLI installed
- npm or yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/K6-Performance-Testing.git
cd K6-Performance-Testing

# Install dependencies
npm install

# Install K6 (if not already installed)
# macOS: brew install k6
# Linux: apt-get install k6
# Windows: choco install k6
```

## 🧪 Running Tests

### K6 Load Tests

```bash
# Run load test (100 VUs for 180 seconds)
k6 run playwright-k6-performance/k6/load-test.js

# Run stress test (ramp-up to 200 VUs)
k6 run playwright-k6-performance/k6/stress-test.js
```

### Playwright Frontend Tests

```bash
# Run all performance tests
npm run test:load

# Run with specific browser
npx playwright test --project=chromium
```

## 📊 Test Configuration

### Load Test (load-test.js)
- **Virtual Users**: 100
- **Duration**: 180 seconds
- **APIs Tested**: 
  - Dashboard API
  - My Requests API
  - Inheritance API
  - Cash Assets API

### Stress Test (stress-test.js)
- **Stage 1**: Ramp-up to 200 users (1 minute)
- **Stage 2**: Sustain 200 users (5 minutes)
- **Stage 3**: Ramp-down to 0 users (30 seconds)

### Playwright Tests
- **Workers**: 10 parallel workers
- **Iterations**: 50 per page type
- **Pages Tested**:
  - Dashboard
  - My Orders
  - Estate Inventory

## 📈 Performance Metrics

### K6 Metrics
- **Response Time**: p(95) < 5000ms
- **Success Rate**: > 95%
- **Error Rate**: < 5%

### Playwright Metrics
- **Page Load Time**: < 5000ms
- **Total Tests**: 150 (50 iterations × 3 pages)

## 📝 API Endpoints Tested

| API | Endpoint | Load Test Threshold |
|-----|----------|-------------------|
| Dashboard | `/api/v1/dashboard` | 5000ms |
| My Requests | `/api/v1/my-requests` | 60000ms |
| Inheritance | `/api/v1/request/inheritance` | 8000ms |
| Cash Assets | `/api/v1/request/inheritance/Cash%20Assets` | 5000ms |

## 🔧 Configuration

### Authentication
Update the bearer token in K6 test files:

```javascript
let access_token = "Bearer YOUR_TOKEN_HERE"
```

### Endpoints
Modify API URLs in test files:

```javascript
const dashboardUrl = "https://your-api-endpoint.com/api/v1/dashboard";
```

## 📊 Viewing Reports

After running tests:

1. **K6 Report**:
   ```bash
   open playwright-k6-performance/reports/summary.html
   ```

2. **Playwright Report**:
   ```bash
   npx playwright show-report
   ```

## ⚠️ Known Limitations

- **My Requests API**: Fails at 100+ VUs (92% failure rate)
- **Inheritance API**: Performance degradation under load (52.8s avg)
- **System Capacity**: Maximum sustainable load is 50-100 concurrent users

## 🚨 Troubleshooting

### 401 Unauthorized Errors
- Update the bearer token in test files
- Ensure token hasn't expired

### Timeout Errors
- Increase timeout thresholds in test configuration
- Check backend API health and response times
- Reduce virtual users (VUs) in test configuration

### Installation Issues
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📚 Resources

- [K6 Documentation](https://k6.io/docs/)
- [Playwright Testing](https://playwright.dev/docs/intro)
- [Performance Testing Best Practices](https://k6.io/docs/testing-guides/load-testing-guide/)

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/improvement`)
2. Commit your changes (`git commit -am 'Add feature'`)
3. Push to the branch (`git push origin feature/improvement`)
4. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Contact

For issues, questions, or contributions, please contact:
- Email: muhammad.umair@azm.dev

---

**Last Updated**: February 1, 2026
**Version**: 1.0.0
