Commands to run the test file
* To execute the test using k6, run the following command in your terminal:
    npm run test:load:report  # Run test and generate HTML report
* After the test completes, open the generated HTML report in your default web browser:
    xdg-open playwright-k6-performance/reports/summary.html 2>/dev/null || true

* For front-end load test update the workers in the config file and run
    npm run test:ui # this will run the performance.spec.ts

* Load Configuration:
    10 parallel workers (concurrent browsers)
    50 iterations per worker
    500 total requests to the dashboard