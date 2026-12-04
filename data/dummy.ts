import type { taskType } from "@/types/task";


export const dummyTasks:taskType[] = [
  {
    id: 1,
    title: "Design review with the team",
    description: `Review the latest dashboard designs with the product and development teams before moving into implementation.

The review should cover the overall layout, navigation structure, color palette, typography, responsive behavior, and consistency across different dashboard sections.

Pay special attention to the task management interface, analytics widgets, filtering experience, and empty states. Collect feedback from each team member and identify any usability issues that might affect the final user experience.

Document all requested changes, categorize them by priority, and update the design files accordingly. Make sure the final designs are approved by the product manager before handing them over to the development team.

Deliverables:
- Updated dashboard mockups.
- List of identified UI/UX issues.
- Feedback summary from stakeholders.
- Final design approval.`,
    priority: "high",
    status: "upcoming",
    startDate: "2026-12-05T09:00",
    endDate: "2026-12-05T11:30",
  },
  {
    id: 2,
    title: "Submit monthly expense report",
    description: `Prepare and submit the monthly expense report for the current accounting period.

Collect all relevant receipts, invoices, transportation expenses, software subscription payments, and other business-related transactions. Cross-check each expense against the company reimbursement policy and ensure that all supporting documents are properly organized.

Update the expense tracking spreadsheet with the correct transaction dates, expense categories, payment methods, and corresponding amounts.

Before submission, verify the calculations and make sure there are no duplicate entries or missing receipts.

Deliverables:
- Completed monthly expense spreadsheet.
- Digital copies of all receipts.
- Summary of total expenses by category.
- Final report submitted to the finance department.`,
    priority: "medium",
    status: "upcoming",
    startDate: "2026-12-07T10:00",
    endDate: "2026-12-07T12:00",
  },
  {
    id: 3,
    title: "Client onboarding call",
    description: `Conduct an initial onboarding meeting with the new client to introduce the project team, establish communication channels, and discuss the overall project expectations.

Start by understanding the client's business objectives, existing workflows, technical requirements, and any specific challenges they expect the project to address.

Present the proposed project timeline, major milestones, expected deliverables, development methodology, and communication process. Explain how progress updates will be shared and how feedback or change requests should be submitted.

Discuss access requirements, required documentation, third-party integrations, and any dependencies that might affect the development schedule.

Deliverables:
- Meeting notes and discussion summary.
- Confirmed project requirements.
- Agreed communication channels.
- Initial project milestone approval.
- List of pending client information and access credentials.`,
    priority: "high",
    status: "missed",
    startDate: "2026-11-28T14:00",
    endDate: "2026-11-28T15:00",
  },
  {
    id: 4,
    title: "Update project documentation",
    description: `Review and update the existing project documentation to ensure it accurately reflects the latest application architecture, API behavior, development workflow, and deployment process.

Start by reviewing the current README file and identifying outdated instructions, missing configuration details, and incorrect references.

Update the installation guide with the latest dependencies, environment variables, database configuration, and setup commands. Review the API documentation and make sure all endpoints include their correct HTTP methods, request parameters, response structures, and authentication requirements.

Also document recent architectural changes, important service dependencies, caching strategies, and any background processes introduced in the latest release.

Deliverables:
- Updated README and installation guide.
- Revised API documentation.
- Environment configuration examples.
- Updated architecture overview.
- Deployment and troubleshooting instructions.`,
    priority: "low",
    status: "upcoming",
    startDate: "2026-12-10T13:30",
    endDate: "2026-12-10T16:00",
  },
  {
    id: 5,
    title: "Fix login page bug",
    description: `Investigate and resolve an issue where users accessing the application through mobile Safari are unable to submit the login form successfully.

Begin by reproducing the issue on different iOS devices and Safari versions. Inspect browser console errors, network requests, form validation behavior, and authentication API responses to identify the underlying cause.

Pay particular attention to differences in input handling, browser autofill behavior, cookie policies, session management, and JavaScript event handling between Safari and other browsers.

After identifying the root cause, implement a minimal fix without affecting the existing authentication workflow. Verify that the login process works correctly for both existing and newly registered users.

Testing requirements:
- Test on multiple mobile Safari versions.
- Verify email and password validation.
- Confirm successful authentication and session persistence.
- Check error messages for invalid credentials.
- Ensure Chrome and Firefox login functionality remains unaffected.

Deliverables:
- Root cause analysis.
- Implemented bug fix.
- Regression test results.
- Updated issue tracking ticket.`,
    priority: "high",
    status: "missed",
    startDate: "2026-12-01T09:30",
    endDate: "2026-12-01T12:30",
  },
  {
    id: 6,
    title: "Weekly sprint planning",
    description: `Organize the weekly sprint planning session to review the current development progress, prioritize outstanding work, and establish the objectives for the upcoming sprint.

Start by reviewing completed tasks from the previous sprint and identifying any unfinished work that needs to be carried forward. Discuss blockers, technical challenges, and dependencies that might affect upcoming development activities.

Review the product backlog with the team and prioritize tasks based on business value, urgency, complexity, and available development capacity.

Estimate the effort required for each selected task and assign responsibilities based on team availability and expertise.

Deliverables:
- Reviewed and prioritized product backlog.
- Finalized sprint objectives.
- Estimated development tasks.
- Assigned team responsibilities.
- Identified risks and dependencies.`,
    priority: "medium",
    status: "upcoming",
    startDate: "2026-12-08T11:00",
    endDate: "2026-12-08T12:30",
  },
  {
    id: 7,
    title: "Organize team lunch",
    description: `Coordinate a team lunch event to encourage collaboration and provide an opportunity for team members to spend time together outside regular project activities.

Identify suitable restaurants based on location, available seating capacity, food quality, accessibility, and overall budget. Collect dietary preferences and restrictions from all participants before finalizing the venue.

Compare available menu options and estimate the total cost, including taxes and service charges. Once the restaurant is selected, confirm the reservation and communicate the event details to everyone.

Make sure the selected date and time work for all team members and that the venue can accommodate the expected group size.

Deliverables:
- Final restaurant selection.
- Confirmed participant list.
- Collected dietary preferences.
- Reservation confirmation.
- Estimated event budget.`,
    priority: "low",
    status: "upcoming",
    startDate: "2026-12-12T12:00",
    endDate: "2026-12-12T14:00",
  },
  {
    id: 8,
    title: "Renew software licenses",
    description: `Review all software subscriptions currently used by the development and operations teams and identify licenses that are approaching their expiration dates.

Prepare an inventory containing the software name, subscription plan, license owner, expiration date, renewal cost, and number of active users.

Contact the relevant team leads to confirm whether each subscription is still required. Identify unused licenses, duplicate subscriptions, and opportunities to reduce recurring expenses by switching to more suitable plans.

For subscriptions that need renewal, verify the billing information, payment method, pricing changes, and renewal conditions before processing payments.

Deliverables:
- Updated software license inventory.
- List of subscriptions requiring renewal.
- Identification of unused or duplicate licenses.
- Confirmed renewal costs.
- Updated subscription records and payment confirmations.`,
    priority: "medium",
    status: "missed",
    startDate: "2026-11-30T10:00",
    endDate: "2026-11-30T11:00",
  },
];