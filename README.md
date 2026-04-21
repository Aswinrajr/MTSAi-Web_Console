# MTSAi Support & Review Console (MVP Phase 1)

This repository contains the Phase 1 MVP implementation for the Miracle Traffic Ai (MTSAi) Support Console—a dedicated internal tool designed for operational handling of commuter rewards.

### 🌐 [Live Demo: https://mts-ai-web-console.vercel.app](https://mts-ai-web-console.vercel.app)

## 🚀 Overview

The console provides support staff with a unified interface to lookup transactions, review commuter details (masked for privacy), manage failed disbursements, and maintain an audit-trail of investigation notes.

## 🚦 Project Domain: Bengaluru Traffic Rewards
This console is specifically designed for the Bengaluru pilot where commuters are rewarded for following traffic rules. It integrates logic for:
- **AI Camera Validation**: Rewards triggered by ANPR/AI detection of helmet usage and lane discipline.
- **Compliance Tracking**: Monitoring signal adherence and speed limit compliance across city junctions.
- **Behavioral Incentives**: Payouts for safe-driving streaks and pedestrian safety awareness.

### Key Capabilities
- **Unified Search**: Query records by Ticket ID, Reward ID, or the last 4 digits of a mobile number.
- **Privacy-First Display**: Automatically masks sensitive commuter data (mobile PII) in accordance with privacy compliance.
- **Support Workflows**:
  - **Manual Retry**: Force-trigger a disbursement retry for bank-level failures.
  - **Review Toggling**: Protect suspicious or complex cases by flagging them for "Under Review" status.
  - **Audit Logging**: Every action (retries, flags, notes) is logged in a persistent audit history.

---

## 🔍 How to Review (Happy Path)
To quickly evaluate the core flows of this MVP, please follow these steps:
1.  **Search**: Go to **Reward Lookup** and search for `9992`. You will find a record for Raghav Juyal (verified by the last 4 digits of his mobile).
2.  **Review**: Click on any record. Observe the **Transaction Timeline** and **Masked Data**.
3.  **Action**: In the detail view, click **"Trigger Manual Retry"** on any Failed record. Notice the status updates to "Pending" and the **Action Taken By** audit log updates instantly.
4.  **Audit**: Add an **Internal Note** like "Verified helmet usage via camera manual check" and see it persist in the history.

## 🛠️ Tech Stack & Setup

### Requirements
- **Node.js**: v18.x or above
- **Package Manager**: npm or yarn

### 1. Backend Setup
Navigate to the `Backend` directory and start the mock service layer.
```bash
cd Backend
npm install
npm start
```
*Port: 8080*

### 2. Frontend Setup
Navigate to the `Frontend` directory and launch the development environment.
```bash
cd Frontend
npm install
npm run dev
```
*Access via: http://localhost:5173*

---

## 🧠 Assumptions & Simplifications

### Strategic Assumptions
1. **City-Scoped Scope**: Designed for a localized city pilot (Phase 1 Bengaluru).
2. **Commuter Definition**: I have assumed the 'Commuter' represents a vehicle owner whose compliance with traffic rules (detected via ANPR/AI) has triggered a financial reward. The console is designed to handle payout failures for these rule-based incentives.
3. **Internal Identity**: Assumes the user is an authenticated internal admin. Roles/Permissions are handled via the console logic in this MVP.
4. **Data Masking**: I implemented masking logic at the **Service Layer (Backend)** to ensure that PII (Personally Identifiable Information) never reaches the browser's persistent state in plain text, adhering to security best practices.
5. **Audit Integrity**: The "Action Taken By" markers (e.g., `actor: "Support Admin"`) represent the system detecting the current session user.

### Deliberate Simplifications
- **Mock Data**: Uses a persistent JSON-based mock layer (`mockData.json`) instead of a full SQL/NoSQL database to allow for rapid iteration and zero-config deployment.
- **No Live Gateway**: Banking disbursement retries simulate a gateway request by shifting status back to "Pending" for the automated payout engine.
- **Single Session**: In this MVP, we assume a single administrative role for the support staff.

---

## 🔮 Future Improvements (Next 3-4 Days)
- **Evidence Attachments**: Add the ability for support staff to view the actual AI-captured image/video of the traffic compliance event directly in the console to verify disputed rewards.
- **Bulk Actions**: Enable "Bulk Retry" for instances where a specific bank gateway went down, allowing operations to fix 100+ failed rewards with one click.
- **Geospatial Heatmaps**: Integrate a map view showing junctions with the highest "Reward Failure" rates, helping the engineering team identify faulty ANPR cameras or connectivity issues.
- **Role-Based Access Control (RBAC)**: Implementing JWT-based authentication to distinguish between "Support Level 1" and "Support Level 2".

---

## 🎨 Design & AI Tooling Disclosure
During development, the following tools were utilized to accelerate execution:
- **Antigravity (AI)**: Primary coding assistant for frontend development and backend logic wiring.
- **Pinterest**: Visual reference for premium admin dashboard layouts and Bento-grid aesthetics.
- **Themes**: Implemented a dynamic **Light/Dark Mode** toggle to support operations staff across various environments.

---

## ✅ Deliverables & Tests
Basic tests have been included to verify core logic:
- **Backend Smoke Tests**: Located in `/Backend/tests/smoke.test.js`. 
  - *Run with:* `node tests/smoke.test.js` (while backend is running).
- **Frontend Logic Tests**: Located in `/Frontend/src/utils/test-utils.js`.
  - *Run with:* `node src/utils/test-utils.js`.

