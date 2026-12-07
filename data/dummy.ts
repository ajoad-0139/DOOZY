import type { TaskViewProps } from "@/types/task";

/** Local "YYYY-MM-DDTHH:mm" string, `dayOffset` days from today (0 = today). */
const at = (dayOffset: number, hour: number, minute = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(hour, minute, 0, 0);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};

export const dummyTasks = [
  // ---- Today ----
  {
    id: 1,
    title: "Morning Run",
    description: `Start the day with a structured outdoor running session covering approximately 5 kilometers. The primary objective is to maintain a comfortable and consistent pace rather than focusing on speed or personal records.

Before starting, spend a few minutes warming up with light jogging, dynamic stretches, and mobility exercises. Begin the run at a moderate pace and gradually settle into a rhythm that allows you to maintain steady breathing throughout the session.

During the run, focus on proper running posture, controlled breathing, and maintaining an even pace. Avoid unnecessary acceleration, especially during the first kilometer. If needed, take short walking breaks while keeping the overall session active.

After completing the distance, spend time cooling down with light walking and stretching. Pay particular attention to the calves, hamstrings, quadriceps, and lower back.

**Expected outcome:** Complete the 5 km session comfortably, improve cardiovascular endurance, and establish a consistent morning exercise routine that supports overall physical fitness.`,
    priority: "low",
    status: "completed",
    startDate: at(0, 7),
    endDate: at(0, 8),
  },
  {
    id: 2,
    title: "Design review with the team",
    description: `Conduct a comprehensive review of the latest dashboard interface designs before moving into the next stage of development. The meeting should involve the product team, UI/UX designers, and frontend developers to ensure that the proposed designs satisfy both user requirements and technical constraints.

**1. Review the overall interface**

Go through every major dashboard section, including the navigation sidebar, top navigation bar, summary cards, data visualization components, task management interface, and detailed preview panels. Evaluate whether the layout maintains visual consistency and whether the information hierarchy makes important content easy to identify.

**2. Evaluate user experience**

Review the navigation flow and identify areas where users might experience confusion or unnecessary interactions. Pay attention to spacing, typography, color contrast, component alignment, responsive behavior, and accessibility. Verify that important actions are clearly distinguishable from secondary actions.

**3. Discuss development feasibility**

Work with the development team to identify components that may require additional implementation effort. Discuss reusable UI components, dynamic content requirements, responsive layout constraints, loading states, empty states, and error handling. Identify any design decisions that could introduce unnecessary frontend complexity.

**4. Collect feedback and finalize changes**

Document feedback from all participants and categorize the required modifications based on their importance. Separate critical usability issues from minor visual improvements. Assign responsibilities for the necessary changes and establish a realistic timeline for completing them.

**Expected deliverables:**
- A reviewed and approved dashboard design.
- A documented list of required UI/UX improvements.
- Agreement on reusable component structures.
- A prioritized list of frontend implementation tasks.
- Final approval before development handoff.`,
    priority: "high",
    status: "upcoming",
    startDate: at(0, 9),
    endDate: at(0, 11, 30),
  },
  {
    id: 3,
    title: "Prepare Work Report",
    description: `Prepare a detailed weekly work report documenting development progress, completed responsibilities, ongoing activities, technical challenges, and upcoming priorities. The report should provide a clear overview of the week's accomplishments and help the team understand the current state of the project.

**1. Review completed activities**

Go through the tasks completed during the week and document the features, bug fixes, API improvements, and other development activities that have been delivered. Include enough technical context to explain what was implemented and why the work was necessary.

**2. Document ongoing development**

Identify tasks that are still in progress and explain their current implementation status. Mention any unfinished functionality, pending code reviews, unresolved integration requirements, or dependencies that could affect delivery timelines.

**3. Record technical challenges**

Document important problems encountered during development and explain how they were investigated or resolved. Include relevant details about performance issues, database queries, API response times, deployment configurations, or unexpected application behavior.

**4. Highlight blockers and dependencies**

List anything preventing development from progressing as expected. Explain whether the blocker requires assistance from another team member, additional requirements from stakeholders, infrastructure changes, or further technical investigation.

**5. Establish next week's priorities**

Prepare a prioritized list of upcoming tasks. Identify the most important deliverables, estimate the expected effort where possible, and highlight activities that should be completed before starting dependent tasks.

**Report structure:**
- Executive summary of the week's progress.
- Completed tasks and delivered features.
- Ongoing development activities.
- Technical challenges and resolutions.
- Pending blockers and dependencies.
- Priorities and action items for the next week.

**Expected outcome:** Produce a clear, professional weekly report that can be shared with the project manager and development team to communicate progress, accountability, and upcoming responsibilities.`,
    priority: "medium",
    status: "upcoming",
    startDate: at(0, 13),
    endDate: at(0, 17),
  },
  {
    // overlaps "Prepare Work Report" -> both cards show the "overlaps" tag
    id: 4,
    title: "Team Sync",
    description: `Organize and participate in the weekly development team synchronization meeting. The purpose of this session is to ensure that every team member understands the current sprint progress, upcoming responsibilities, potential dependencies, and issues requiring collaborative discussion.

**1. Individual progress updates**

Ask each team member to briefly explain what they have accomplished since the previous meeting. Review completed features, recently merged pull requests, resolved bugs, and any other meaningful contributions to the project.

**2. Current development activities**

Discuss the tasks currently being implemented and evaluate whether they are progressing according to the sprint plan. Identify activities that require additional technical discussion, code review, or collaboration between multiple developers.

**3. Technical challenges and blockers**

Give team members an opportunity to raise implementation difficulties, unexpected bugs, infrastructure problems, or unclear requirements. Discuss possible solutions and determine whether additional assistance or changes to the original plan are necessary.

**4. Task coordination**

Review upcoming assignments and identify dependencies between different development activities. Ensure that tasks are assigned clearly and that everyone understands their responsibilities and expected deliverables.

**5. Meeting documentation**

Record important discussions, technical decisions, assigned responsibilities, and follow-up actions. Make sure that unresolved topics are documented so they can be addressed in subsequent meetings.

**Expected outcome:** Establish a shared understanding of project progress, improve communication between developers, identify blockers early, and ensure that the team remains aligned with the current sprint objectives.`,
    priority: "medium",
    status: "upcoming",
    startDate: at(0, 16),
    endDate: at(0, 17, 30),
  },
  {
    // crosses midnight -> appears today AND tomorrow
    id: 5,
    title: "Deploy Release",
    description: `Perform the production deployment of the latest application release during the scheduled low-traffic maintenance window. This deployment includes preparing the release environment, validating the application build, applying required infrastructure changes, and verifying that all critical application features continue to operate correctly after the release.

**1. Pre-deployment preparation**

Review the release branch and confirm that all intended changes have been merged. Verify that automated tests, integration tests, and relevant quality checks have passed successfully. Review environment-specific configuration values, database migration requirements, storage permissions, and external service dependencies.

Ensure that the production deployment package contains the correct application version. Confirm that the required environment variables and secrets are configured correctly and that no development-only configuration is included.

**2. Database and infrastructure readiness**

Review pending database migrations and determine whether any migration could introduce compatibility issues. Verify database connectivity, cache availability, background worker health, and other infrastructure dependencies.

If database modifications are required, ensure that a recent backup is available and that the migration procedure has been reviewed before execution.

**3. Application deployment**

Deploy the approved release to the production environment following the established deployment procedure. Monitor the deployment process and verify that application services restart successfully.

Check that frontend assets, backend services, API routes, and scheduled background processes are available after deployment.

**4. Post-deployment verification**

Perform smoke tests against the most important application workflows. Verify authentication, user-facing pages, critical API endpoints, database operations, and file upload functionality where applicable.

Monitor application logs, server resource utilization, response times, and error rates. Pay particular attention to unexpected exceptions and failed external service requests.

**5. Rollback readiness**

Keep the previous stable application version available throughout the deployment. If critical errors or unexpected production behavior occur, follow the documented rollback procedure and restore the previous stable release.

**Expected deliverables:**
- Successfully deployed production release.
- Verified application health and critical workflows.
- Reviewed deployment logs and monitoring metrics.
- Documented deployment issues, if any.
- Confirmation that the production environment is operating normally.`,
    priority: "high",
    status: "upcoming",
    startDate: at(0, 23),
    endDate: at(1, 1),
  },

  // ---- Tomorrow ----
  {
    id: 6,
    title: "Attend Meetings",
    description: `Attend the scheduled planning and stakeholder meetings to review current project activities, communicate development progress, and coordinate upcoming deliverables. The meetings should help establish a shared understanding between technical contributors, project managers, and business stakeholders.

**1. Project status discussion**

Present an overview of the current project status, including recently completed work, ongoing development, and major milestones. Explain whether the project is progressing according to the agreed schedule and highlight any activities that require additional attention.

**2. Stakeholder feedback**

Listen to feedback regarding recently delivered features and ongoing product requirements. Clarify ambiguous requirements, discuss proposed changes, and identify areas where additional technical information or demonstrations may be necessary.

**3. Planning and prioritization**

Review upcoming deliverables and determine which activities should receive the highest priority. Discuss dependencies between tasks, expected completion dates, and the availability of the required resources.

**4. Risk and blocker identification**

Identify potential risks that could affect project delivery. Discuss technical dependencies, unresolved decisions, integration requirements, and resource constraints. Determine appropriate follow-up actions for each significant issue.

**5. Meeting notes and follow-ups**

Document important decisions, updated requirements, assigned responsibilities, and agreed deadlines. Share relevant notes with the team so that everyone has access to the same information.

**Expected outcome:** Ensure that project stakeholders and development teams remain aligned, requirements are clearly understood, and upcoming deliverables have well-defined priorities and responsibilities.`,
    priority: "medium",
    status: "upcoming",
    startDate: at(1, 8),
    endDate: at(1, 10),
  },
  {
    id: 7,
    title: "Prepare Speech",
    description: `Prepare a complete presentation for Friday's scheduled speaking session. The objective is to develop a well-structured speech that communicates the main subject clearly, maintains audience engagement, and delivers the intended message within the available presentation time.

**1. Research and organize the content**

Review the presentation topic and gather relevant information, supporting examples, and reference materials. Identify the most important points that the audience should understand and remove unnecessary details that could distract from the central message.

**2. Develop the presentation structure**

Create a logical sequence consisting of an engaging introduction, clearly organized main discussion points, and a strong conclusion. Ensure that each section connects naturally with the next and that the overall narrative remains easy to follow.

**3. Prepare supporting materials**

Create presentation slides or visual references where necessary. Use diagrams, examples, statistics, and illustrations to support important explanations. Keep the slides readable and avoid placing excessive information on individual slides.

**4. Rehearse the delivery**

Practice the complete speech multiple times while paying attention to speaking speed, pronunciation, pauses, and transitions. Measure the total presentation duration and adjust the content if it exceeds the allocated time.

**5. Final review**

Review the presentation from the audience's perspective. Check whether the main message is understandable, whether the examples are relevant, and whether the conclusion effectively summarizes the important points.

**Expected deliverables:**
- Finalized speech content.
- Completed presentation slides, if required.
- Rehearsed presentation within the allocated time.
- Prepared answers for likely audience questions.`,
    priority: "low",
    status: "upcoming",
    startDate: at(1, 10),
    endDate: at(1, 12),
  },
  {
    id: 8,
    title: "Go for a Check-up",
    description: `Attend the scheduled annual health check-up and complete the recommended routine examinations. The purpose of this appointment is to review general health indicators, discuss any concerns, and maintain an updated record of routine examination results.

**1. Prepare for the appointment**

Gather previous examination reports, relevant medical documents, and any information that may be useful during the consultation. Review the clinic's appointment instructions and confirm whether any preparation is required before specific tests.

**2. Complete routine examinations**

Attend the scheduled consultation and complete the routine examinations recommended by the healthcare provider. Follow the clinic's instructions for any measurements, laboratory tests, or additional assessments.

**3. Discuss health concerns**

Use the consultation to discuss any general concerns, questions, or changes that should be reviewed by the healthcare provider. Ask for clarification whenever medical instructions or examination results are unclear.

**4. Review examination results**

Collect the available reports and discuss their findings with the healthcare provider. Understand any recommendations for additional examinations, lifestyle adjustments, or future appointments.

**5. Organize follow-up information**

Keep the examination reports and recommendations organized for future reference. Record any follow-up appointments or additional tests that have been advised.

**Expected outcome:** Complete the annual examination, receive the relevant reports and professional recommendations, and maintain an organized record of the appointment for future reference.`,
    priority: "high",
    status: "upcoming",
    startDate: at(1, 13),
    endDate: at(1, 16),
  },

  // ---- Day after tomorrow: intentionally empty ----

  // ---- Outside the 3-day window: should NOT appear ----
  {
    id: 9,
    title: "Dentist (next week)",
    description: `Attend the scheduled dental cleaning appointment and complete a routine oral examination. The appointment should focus on maintaining oral hygiene, identifying potential dental problems early, and receiving professional recommendations for ongoing dental care.

**1. Appointment preparation**

Confirm the appointment details and prepare any relevant information about previous dental treatments, current concerns, or changes in oral health. Make a note of any tooth sensitivity, gum discomfort, or other symptoms that should be discussed.

**2. Dental examination**

Attend the examination and allow the dentist to assess the general condition of the teeth and gums. Discuss any areas of discomfort and ask whether additional diagnostic examinations are necessary.

**3. Professional cleaning**

Complete the recommended cleaning procedure to remove accumulated plaque and tartar. Follow the dentist's instructions throughout the procedure and ask about any recommended precautions afterward.

**4. Oral hygiene recommendations**

Discuss appropriate brushing techniques, flossing habits, and other preventive care practices. Ask for recommendations regarding dental products or changes to the existing oral hygiene routine.

**5. Follow-up planning**

Review the examination findings and arrange any additional treatment or follow-up appointments if recommended by the dentist.

**Expected outcome:** Complete the scheduled cleaning, review the condition of the teeth and gums, and establish a practical routine for maintaining long-term oral health.`,
    priority: "low",
    status: "upcoming",
    startDate: at(7, 10),
    endDate: at(7, 11),
  },
  {
    id: 10,
    title: "Yesterday's call",
    description: `Complete the documentation and follow-up activities associated with yesterday's project discussion. The objective is to ensure that all important information from the call is properly recorded and that any responsibilities or decisions made during the discussion are not overlooked.

**1. Review the meeting notes**

Go through the notes, shared documents, and any available call recordings or discussion summaries. Identify the primary topics covered during the conversation and organize the information into meaningful sections.

**2. Extract important decisions**

Identify the decisions made during the discussion, including changes to requirements, technical approaches, delivery expectations, or project priorities. Make sure that important decisions are documented clearly enough for other team members to understand.

**3. Identify action items**

Create a list of follow-up activities assigned during the call. Include the responsible person, expected deliverable, and relevant deadline wherever applicable.

**4. Organize shared resources**

Collect links, documents, reference materials, and other resources shared during the discussion. Store them in the appropriate project location so they can be accessed easily later.

**5. Prepare follow-up communication**

If any questions remain unanswered, prepare a short follow-up message requesting the necessary clarification. Share the meeting summary with relevant participants when appropriate.

**Expected outcome:** Maintain an accurate record of the discussion, preserve important project decisions, and ensure that all follow-up responsibilities are clearly documented.`,
    priority: "low",
    status: "completed",
    startDate: at(-1, 15),
    endDate: at(-1, 16),
  },
] as TaskViewProps["tasks"];