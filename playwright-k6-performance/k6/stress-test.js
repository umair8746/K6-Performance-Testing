import http from "k6/http";
import { check, sleep, group } from "k6";
import { Trend, Rate, Counter } from "k6/metrics";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import { textSummary } from "https://jslib.k6.io/k6-summary/0.0.1/index.js";

let access_token = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzY0MzExNzg4LCJpYXQiOjE3NjQzMTA4ODgsImp0aSI6Ijk0ZjY4ZGMwMDhiMzQ0MDU4MmNlZTg4NThhN2VkMGEzIiwidXNlcl9pZCI6IjQzIn0.XCAwNWcCyNwbd4BlUE0BZOjknf5LqGx2WMGGSmhlOqI"

// Custom metrics
const dashboardDuration = new Trend("dashboard_request_duration");
const dashboardSuccessRate = new Rate("dashboard_success_rate");
const dashboardErrors = new Counter("dashboard_errors");

const myRequestDuration = new Trend("myRequest_request_duration");
const myRequestSuccessRate = new Rate("myRequest_success_rate");
const myRequestErrors = new Counter("myRequest_errors");

const inheritanceDuration = new Trend("inheritanceInvestment_request_duration");
const inheritanceSuccessRate = new Rate("inheritanceInvestment_success_rate");
const inheritanceErrors = new Counter("inheritanceInvestment_errors");

const cashAssetsDuration = new Trend("cashAssets_request_duration");
const cashAssetsSuccessRate = new Rate("cashAssets_success_rate");
const cashAssetsErrors = new Counter("cashAssets_errors");

export const options = {
  stages: [
    { duration: "1m", target: 200 }, // Ramp-up to 10 users over 1 minutes
    { duration: "5m", target: 200 }, // Stay at 200 users for 5 minutes
    { duration: "30s", target: 0 }, // Ramp-down to 0 users over 30 seconds
  ],
  thresholds: {
    'http_req_duration': ['p(95)<5000'], // 95% of requests should be below 500ms
    'dashboard_success_rate': ['rate>0.95'], // 95% success rate
    'http_req_failed': ['rate<0.05'], // Error rate should be less than 5%
  },

  // vus: 100,            // virtual users
  // duration: "180s",    // total test duration
  // thresholds: {
  //   'http_req_duration': ['p(95)<5000'], // 95% of requests should be below 500ms
  //   'dashboard_success_rate': ['rate>0.95'], // 95% success rate
  //   'http_req_failed': ['rate<0.05'], // Error rate should be less than 5%
  // },
};

export default function () {
  // Dashboard API Load Test
  group("Dashboard API Load Test", function () {
    const dashboardUrl = "https://qa-squadb-merath.api.azm-dev.com/api/v1/dashboard";
    const params = {
      headers: {
        Accept: "application/json, text/plain, */*",
        "Accept-Language": "ar",
        Authorization: access_token,
        "Cache-Control": "no-cache",
        Origin: "https://qa-squadb-merath.web.azm-dev.com",
        Pragma: "no-cache",
        Priority: "u=1, i",
        Referer: "https://qa-squadb-merath.web.azm-dev.com/",
        "Sec-Fetch-Dest": "empty",
        "Sec-Fetch-Mode": "cors",
        "Sec-Fetch-Site": "same-site",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
        "sec-ch-ua": '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": '"Linux"',
        Cookie: 'sessionid=v1a75y6rpex3vjzj3pnv0er78ua4nun6'
      },
    };

    const res = http.get(dashboardUrl, params);

    // Record custom metrics
    dashboardDuration.add(res.timings.duration);

    const success = check(res, {
      "Status is 200": (r) => r.status === 200,
      "Response time < 5000ms": (r) => r.timings.duration < 5000,
      "Response has body": (r) => r.body.length > 0,
    });

    dashboardSuccessRate.add(success);

    if (!success) {
      dashboardErrors.add(1);
      console.error(`Check failed! Status: ${res.status}, Duration: ${res.timings.duration}ms`);
    }

    sleep(1);
  });

  // My Requests API Load Test -- My Orders page
  group("My Requests API Load Test", function () {
    const myRequestsUrl = "https://qa-squadb-merath.api.azm-dev.com/api/v1/my-requests?sort=asc&preview_invalid_certificates=false";
    const params2 = {
      headers: {
        Accept: "application/json, text/plain, */*",
        "Accept-Language": "ar",
        Authorization: access_token,
        "Cache-Control": "no-cache",
        Origin: "https://qa-squadb-merath.web.azm-dev.com",
        Pragma: "no-cache",
        Priority: "u=1, i",
        Referer: "https://qa-squadb-merath.web.azm-dev.com/",
        "Sec-Fetch-Dest": "empty",
        "Sec-Fetch-Mode": "cors",
        "Sec-Fetch-Site": "same-site",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
        "sec-ch-ua": '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": '"Linux"',
        Cookie: 'sessionid=v1a75y6rpex3vjzj3pnv0er78ua4nun6'
      },
    };

    const res2 = http.get(myRequestsUrl, params2);

    // Record custom metrics
    myRequestDuration.add(res2.timings.duration);

    const success2 = check(res2, {
      "My Requests - Status is 200": (r) => r.status === 200,
      "My Requests - Response time < 60000ms": (r) => r.timings.duration < 15000,
      "My Requests - Response has body": (r) => r.body.length > 0,
    });
    myRequestSuccessRate.add(success2);


    if (!success2) {
      myRequestErrors.add(1);
      console.error(`My Requests API failed! Status: ${res2.status}, Duration: ${res2.timings.duration}ms`);
    }

    sleep(1);
  });

  // Inheritance Assets API Load Test -- Estate Inventory page
  group("Inheritance Assets API Load Test", function () {
    const inheritanceUrl = "https://qa-squadb-merath.api.azm-dev.com/api/v1/request/inheritance?id=5891a459-3882-486c-890f-44f5340f2f09";
    const params3 = {
      headers: {
        Accept: "application/json, text/plain, */*",
        "Accept-Language": "ar",
        Authorization: access_token,
        "Cache-Control": "no-cache",
        Origin: "https://qa-squadb-merath.web.azm-dev.com",
        Pragma: "no-cache",
        Priority: "u=1, i",
        Referer: "https://qa-squadb-merath.web.azm-dev.com/",
        "Sec-Fetch-Dest": "empty",
        "Sec-Fetch-Mode": "cors",
        "Sec-Fetch-Site": "same-site",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
        "sec-ch-ua": '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": '"Linux"',
        Cookie: 'csrftoken=cOL3KPDEildU3xihf6N06HLxGqZUnFG2; sessionid=x9mhhagultb1dp86c4t3eb5bdiogu5n0'
      },
    };

    const res3 = http.get(inheritanceUrl, params3);

    // Record custom metrics
    inheritanceDuration.add(res3.timings.duration);

    const success3 = check(res3, {
      "Inheritance - Status is 200": (r) => r.status === 200,
      "Inheritance - Response time < 8000ms": (r) => r.timings.duration < 8000,
      "Inheritance - Response has body": (r) => r.body.length > 0,
    });
    inheritanceSuccessRate.add(success3);

    if (!success3) {
      inheritanceErrors.add(1);
      console.error(`Inheritance API failed! Status: ${res3.status}, Duration: ${res3.timings.duration}ms`);
    }

    sleep(1);
  });

  // Cash Assets API Load Test -- View Assets of Cash
  group("Cash Assets API Load Test", function () {
    const cashAssetsUrl = "https://qa-squadb-merath.api.azm-dev.com/api/v1/request/inheritance/Cash%20Assets/5891a459-3882-486c-890f-44f5340f2f09?division_eligible_deeds_only=false";
    const params4 = {
      headers: {
        Accept: "application/json, text/plain, */*",
        "Accept-Language": "ar",
        Authorization: access_token,
        "Cache-Control": "no-cache",
        Origin: "https://qa-squadb-merath.web.azm-dev.com",
        Pragma: "no-cache",
        Priority: "u=1, i",
        Referer: "https://qa-squadb-merath.web.azm-dev.com/",
        "Sec-Fetch-Dest": "empty",
        "Sec-Fetch-Mode": "cors",
        "Sec-Fetch-Site": "same-site",
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36",
        "sec-ch-ua": '"Google Chrome";v="141", "Not?A_Brand";v="8", "Chromium";v="141"',
        "sec-ch-ua-mobile": "?0",
        "sec-ch-ua-platform": '"Linux"',
        Cookie: 'csrftoken=cOL3KPDEildU3xihf6N06HLxGqZUnFG2; sessionid=x9mhhagultb1dp86c4t3eb5bdiogu5n0'
      },
    };

    const res4 = http.get(cashAssetsUrl, params4);

    // Record custom metrics
    cashAssetsDuration.add(res4.timings.duration);

    const success4 = check(res4, {
      "Cash Assets - Status is 200": (r) => r.status === 200,
      "Cash Assets - Response time < 5000ms": (r) => r.timings.duration < 5000,
      "Cash Assets - Response has body": (r) => r.body.length > 0,
    });
    cashAssetsSuccessRate.add(success4);

    if (!success4) {
      cashAssetsErrors.add(1);
      console.error(`Cash Assets API failed! Status: ${res4.status}, Duration: ${res4.timings.duration}ms`);
    }

    sleep(1);
  });
}

export function handleSummary(data) {
  return {
    "playwright-k6-performance/reports/summary.html": htmlReport(data),
    stdout: textSummary(data, { indent: " ", enableColors: true }),
  };
}
