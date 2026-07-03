# Functional Requirements Document (FRD) — Hazrat Ullah

> [w:tblPr] **Note:** This Functional Requirements Document contains the functional specifications for the Notifications, Reviews & Reporting, Analytics, Documents, and AI-Assisted Features modules of the EstateHub Web App, assigned to **Hazrat Ullah**.

## Assigned Modules Summary

- **Module 12 — Notifications** (Section 4.12)
- **Module 13 — Reviews &amp; Reporting** (Section 4.13)
- **Module 19 — Analytics** (Section 4.19)
- **Module 21 — Documents** (Section 4.21)
- **Module 23 — AI-Assisted Features** (Section 4.23)

---

## Module 12 — Notifications

**Description:** Keeps users informed of relevant platform activity through in-app and email notifications (with browser push notifications as the web equivalent of mobile push).

### Web Pages
- Notifications page / dropdown panel

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-12.1** | The system shall generate a notification when a property listing is approved by Admin. |
| **FR-12.2** | The system shall generate a notification when a booking is confirmed, cancelled, or rescheduled. |
| **FR-12.3** | The system shall generate a notification when a new chat message is received while the user is not actively viewing that conversation. |
| **FR-12.4** | The system shall generate a notification when the price of a wishlisted property drops or increases. |
| **FR-12.5** | The system shall generate a notification when a user receives a new offer or response to an offer. |
| **FR-12.6** | The system shall generate a notification when new platform news relevant to the user&apos;s interests is published. |
| **FR-12.7** | The system shall display a notification bell icon with an unread count badge, accessible from all pages. |
| **FR-12.8** | The system shall allow users to mark individual notifications or all notifications as read. |
| **FR-12.9** | The system shall allow users to enable or disable browser push notifications, and configure email notification preferences per category (see Module 2). |
| **FR-12.10** | The system shall retain a notification history accessible via a dedicated Notifications page, with the ability to filter by category. |


---

## Module 13 — Reviews &amp; Reporting

**Description:** Allows users to rate and review agents and properties, and to report fraudulent or misleading listings.

### Web Pages
- Write Review (modal/form)
- Reviews section (within Property Details and Agent Profile pages)
- Report Listing (modal/form)

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-13.1** | The system shall allow Buyers/Tenants to submit a star rating (1–5) and written review for a property. |
| **FR-13.2** | The system shall allow Buyers/Tenants to submit a star rating (1–5) and written review for an Agent. |
| **FR-13.3** | The system shall restrict review submission to users who have an associated completed booking/interaction with the property or agent (verified review). |
| **FR-13.4** | The system shall calculate and display the average rating and total review count for each property and agent. |
| **FR-13.5** | The system shall allow the review author to edit or delete their own review within a configurable time window. |
| **FR-13.6** | The system shall allow Agents to post a public reply to a review of their profile. |
| **FR-13.7** | The system shall allow any logged-in user to report a listing as a &apos;Fake Listing&apos;, selecting a reason from a predefined list (e.g., incorrect price, property does not exist, scam/fraud, duplicate listing). |
| **FR-13.8** | The system shall route reported listings to the Admin Panel (Module 22) for review and action. |
| **FR-13.9** | The system shall prevent the same user from submitting more than one report for the same listing within a short cooldown period (to prevent abuse). |


---

## Module 19 — Analytics

**Description:** Provides role-appropriate charts and reports summarizing platform activity, performance, and trends.

### Web Pages
- Analytics page (Agent, Owner, and Admin variants with role-appropriate scope)

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-19.1** | The system shall display a &apos;Monthly Sales/Transactions&apos; chart showing volume and value over a selectable time range (e.g., last 6, 12 months). |
| **FR-19.2** | The system shall display a &apos;Property Views&apos; chart showing view counts over time for the relevant scope (a specific listing, an Agent&apos;s listings, or platform-wide for Admin). |
| **FR-19.3** | The system shall display a &apos;Most Viewed Properties&apos; ranked list within the relevant scope. |
| **FR-19.4** | The system shall display a &apos;Bookings&apos; chart showing booking volume by status over time. |
| **FR-19.5** | The system shall display a &apos;Revenue&apos; chart showing revenue trends over time, broken down by source (booking fees, deposits, memberships) for Admin, and by listing for Agents/Owners. |
| **FR-19.6** | The system shall display a &apos;Cities&apos; breakdown showing listing distribution and activity by city (Admin scope). |
| **FR-19.7** | The system shall allow filtering all analytics views by a custom date range. |
| **FR-19.8** | The system shall allow exporting analytics data/charts as CSV or image for reporting purposes. |


---

## Module 21 — Documents

**Description:** Provides secure storage, organization, and retrieval of legal and identity documents related to users and properties.

### Web Pages
- Documents page (within Profile and within Property Listing)

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-21.1** | The system shall allow Agents/Owners to upload property-related documents: Property Papers, Ownership Documents, Agreements, associated with a specific listing. |
| **FR-21.2** | The system shall allow users to upload personal identity documents (CNIC/ID) associated with their profile (see Module 2). |
| **FR-21.3** | The system shall support document upload in PDF, JPG, and PNG formats, with a maximum file size per document (e.g., 10 MB). |
| **FR-21.4** | The system shall allow authorized users (owner of the document, and Admin) to download documents as PDF. |
| **FR-21.5** | The system shall restrict document visibility: identity documents are visible only to the uploading user and Admin; property documents are visible to the listing owner, assigned agent, and Admin (and selectively to a serious buyer/tenant during a transaction, with consent). |
| **FR-21.6** | The system shall maintain an audit log of document uploads, views, and downloads for compliance purposes. |


---

## Module 23 — AI-Assisted Features

**Description:** Provides intelligent assistance to users through recommendations, conversational support, and basic predictive estimates. These features are intended as helpful guidance and are explicitly labeled as estimates/suggestions, not guarantees.

### Web Pages
- AI Chatbot (floating widget, accessible platform-wide)
- Recommended Properties (section within Home Dashboard, Module 3)
- Property Price Estimate (section within Property Details / Listing creation)
- Investment Suggestions page

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-23.1** | The system shall generate a &apos;Recommended Properties&apos; list for logged-in users based on their browsing history, saved searches, wishlist, and stated preferences. |
| **FR-23.2** | The system shall provide an AI Chatbot accessible from any page, capable of answering common platform questions (how to list a property, how to schedule a visit, how filters work) and guiding users to relevant pages. |
| **FR-23.3** | The system shall provide a basic Property Price Prediction/Estimate based on comparable listings (similar location, type, size, and amenities), displayed as an estimated price range with a confidence indicator. |
| **FR-23.4** | The system shall clearly label price predictions as &apos;Estimated&apos; and include a disclaimer that the figure is not a professional appraisal. |
| **FR-23.5** | The system shall provide &apos;Investment Suggestions&apos; highlighting areas/cities with notable listing activity or price trends, based on platform data. |
| **FR-23.6** | The system shall enhance search ranking (&apos;Smart Search&apos;) by factoring in listing quality signals (completeness of information, recency, response rate of the agent) alongside relevance to the query. |
| **FR-23.7** | The system shall allow users to provide feedback (thumbs up/down) on recommendations and chatbot responses to improve future suggestions. |


---

# General System Requirements & Workflows

## 5. Non-Functional Requirements

### Performance

| Requirement ID | Specification |
|---|---|
| **NFR-1.1** | Search results pages shall load and display initial results within 2 seconds under normal network conditions (broadband, 10+ Mbps). |
| **NFR-1.2** | The system shall support pagination/infinite scroll to avoid loading more than 20–30 listing cards at once. |
| **NFR-1.3** | Map view shall render up to 200 pins with clustering without noticeable lag (under 1 second to render after pan/zoom). |
| **NFR-1.4** | Chat messages shall be delivered to an online recipient within 2 seconds of being sent. |

### Security

| Requirement ID | Specification |
|---|---|
| **NFR-2.1** | All data in transit shall be encrypted using TLS 1.2 or higher (HTTPS only, no plain HTTP). |
| **NFR-2.2** | Passwords shall be stored using a secure, salted hashing algorithm; plaintext passwords shall never be stored or logged. |
| **NFR-2.3** | Identity documents (CNIC/ID, ownership papers) shall be stored in access-controlled storage, accessible only to authorized roles as defined in Module 21. |
| **NFR-2.4** | The system shall implement role-based access control (RBAC) on both client and server, preventing privilege escalation through direct API calls. |
| **NFR-2.5** | The system shall implement rate limiting on authentication endpoints to mitigate brute-force attacks. |
| **NFR-2.6** | Payment-related data shall comply with applicable data protection regulations; no raw card data shall be stored by the platform. |

### Usability &amp; Accessibility

| Requirement ID | Specification |
|---|---|
| **NFR-3.1** | The web application shall be fully responsive across desktop (≥1280px), tablet (768–1279px), and mobile (≤767px) viewports. |
| **NFR-3.2** | The system shall conform to WCAG 2.1 Level AA accessibility guidelines, including sufficient color contrast, keyboard navigability, and screen-reader-friendly markup. |
| **NFR-3.3** | All interactive elements (buttons, links, form fields) shall have a minimum touch target size of 44x44 pixels on mobile viewports. |
| **NFR-3.4** | The system shall display clear, user-friendly error and validation messages adjacent to the relevant form field. |

### Reliability &amp; Availability

| Requirement ID | Specification |
|---|---|
| **NFR-4.1** | The platform shall target an uptime of 99.5% or higher, excluding scheduled maintenance windows. |
| **NFR-4.2** | The system shall provide graceful degradation: if the mapping service or chatbot is unavailable, the rest of the platform shall remain fully functional. |
| **NFR-4.3** | The system shall implement automated daily backups of the database, with a defined recovery point objective (RPO) of 24 hours. |

### Scalability &amp; Maintainability

| Requirement ID | Specification |
|---|---|
| **NFR-5.1** | The system architecture shall follow a modular, feature-first structure to allow independent development and testing of modules. |
| **NFR-5.2** | The database schema shall support horizontal scaling of read-heavy collections (e.g., properties, messages) as listing and user volume grows. |
| **NFR-5.3** | The system shall support localization (multi-language) without requiring structural code changes, via externalized translation resources.6. Key User Workflows
This section describes the primary end-to-end workflows that span multiple modules, illustrating how the functional requirements work together in practice.
6.1 Workflow — Buyer/Tenant Finds and Books a Property Visit
User searches for properties using Advanced Search filters (Module 5) or browses the Home Dashboard (Module 3).
User views a property&apos;s full details, media, location, and reviews (Module 7).
User optionally uses the Mortgage Calculator to assess affordability (Module 18), saves the property to their Wishlist (Module 8), or adds it to Comparison (Module 9).
User selects &apos;Schedule Visit&apos;, choosing a date, time, and purpose (Module 10).
System creates a booking with status &apos;Pending&apos; and notifies the Agent/Owner (Module 12).
Agent/Owner reviews the request and confirms or cancels it (Module 14/15).
User receives a notification of the booking outcome and, if confirmed, a reminder ahead of the visit.
After the visit, either party marks the booking &apos;Completed&apos;, enabling the user to leave a verified review (Module 13).
6.2 Workflow — Agent/Owner Lists a New Property
Agent/Owner logs in; if unverified, completes identity verification by uploading documents (Module 2).
Once verified, Agent/Owner selects &apos;Add Property&apos; and completes the multi-step listing form: property type, core details, media upload, amenities, and map location (Module 4).
Agent/Owner optionally uploads supporting documents (ownership papers, agreements) (Module 21).
Listing is saved as Draft, then submitted, entering &apos;Pending Approval&apos; status.
Admin reviews the listing in the Approval Queue, checking media, details, and documents (Module 22).
Admin approves (listing becomes Live and searchable) or rejects (with reason, returning to Agent/Owner for correction).
Agent/Owner receives a notification of the outcome (Module 12).
Live listing appears in Search Results (Module 5) and on the Map (Module 6), and may be considered for AI Recommendations (Module 23) and Featured placement (Module 22).
6.3 Workflow — Communication and Offer Submission
Buyer/Tenant views a Property Details page and selects &apos;Contact Agent&apos;, opening a Chat conversation linked to that property (Module 7, Module 11).
Buyer/Tenant and Agent/Owner exchange messages, images, and documents in real time.
Buyer/Tenant submits an offer (sale offer or rental application) through the relevant action, recorded with status &apos;Pending&apos; (Module 16).
Agent/Owner reviews the offer and responds: Accept, Reject, or Counter (communicated via chat and/or a structured offer response).
If accepted, the system may prompt for a deposit payment (Module 17) to formalize the next step.
Both parties receive notifications at each status change (Module 12).
7. Data Requirements
This section summarizes the core data entities required to support the functional requirements above. These represent logical entities; the development team will translate them into a concrete database schema (e.g., Firestore collections or relational tables) during technical design.
7.1 Core Entities
 Entity Description Key Attributes (Examples) Users All registered accounts across roles id, name, email, phone, role, profile_image, verification_status Properties Property listings created by Agents/Owners id, title, description, type, purpose (sale/rent), price, area, bedrooms, bathrooms, location, status, amenities, images, videos, 360_tour, owner_id, agent_id Bookings Visit appointment records id, property_id, requester_id, agent_id, date, time, purpose, status Messages Chat messages between users id, conversation_id, sender_id, type (text/image/pdf/voice), content, timestamp, read_status Reviews Ratings and feedback id, target_type (property/agent), target_id, author_id, rating, comment, created_at Favorites Wishlist entries id, user_id, property_id, added_at Notifications System-generated alerts id, user_id, type, message, read_status, created_at Payments Transaction records id, user_id, type (booking_fee/deposit/membership), amount, status, related_id, created_at Cities Reference data for locations id, name, country Property Types Reference data for property categories id, name Amenities Reference data for amenities/features id, name, icon Agents Agent-specific profile extension user_id, agency_name, license_number, verification_documents Owners Owner-specific profile extension user_id, verification_documents News Articles and market content id, title, category, body, author, published_at Reports User-submitted reports on listings id, property_id, reporter_id, reason, status, created_at Documents Uploaded files (identity/property) id, owner_id, related_entity, type, file_url, uploaded_at8. Acceptance Criteria &amp; Definition of Done
8.1 General Acceptance Criteria
Each functional requirement (FR-x.x) listed in Section 4 is implemented and demonstrably testable against its description
Each user role can access only the modules and actions defined for that role in Section 3
All forms validate input and display clear error messages for invalid data
All listing data submitted by Agents/Owners passes through the Admin approval workflow before becoming publicly visible
The platform is responsive and functions correctly across desktop, tablet, and mobile browser viewports
Real-time features (chat, notifications, online status) function correctly with messages/updates delivered without manual page refresh
All non-functional requirements in Section 5 are met or have a documented, agreed exception
8.2 Module-Level Definition of Done
A module is considered &apos;Done&apos; when:
All functional requirements for that module are implemented and pass functional testing.
UI matches approved wireframes/designs for the relevant screens.
Role-based access control is verified for that module across all applicable roles.
Relevant data is correctly persisted, retrieved, and reflected across dependent modules (e.g., a new listing appears in Search, Map, and Home).
Edge cases and error states (empty results, failed uploads, network errors) are handled gracefully with appropriate messaging.
The module has been reviewed and approved by the Product Owner / Business Analyst against this FRD.
9. Out of Scope (Current Release)
The following items are explicitly excluded from the current scope of this FRD. They may be considered for future releases and should be tracked separately in a product backlog.
Native mobile applications (iOS/Android) and mobile-specific hardware features (biometric login, native push notifications) — covered separately in a mobile FRD if required
Integration with a live, production payment gateway (initial release uses simulated payments as defined i |

## 6. Key User Workflows

### Workflow: Buyer/Tenant Finds and Books a Property Visit

1. User searches for properties using Advanced Search filters (Module 5) or browses the Home Dashboard (Module 3).
User views a property&apos;s full details, media, location, and reviews (Module 7).
User optionally uses the Mortgage Calculator to assess affordability (Module 18), saves the property to their Wishlist (Module 8), or adds it to Comparison (Module 9).
User selects &apos;Schedule Visit&apos;, choosing a date, time, and purpose (Module 10).
System creates a booking with status &apos;Pending&apos; and notifies the Agent/Owner (Module 12).
Agent/Owner reviews the request and confirms or cancels it (Module 14/15).
User receives a notification of the booking outcome and, if confirmed, a reminder ahead of the visit.
After the visit, either party marks the booking &apos;Completed&apos;, enabling the user to leave a verified review (Module 13).

### Workflow: Agent/Owner Lists a New Property

1. Agent/Owner logs in; if unverified, completes identity verification by uploading documents (Module 2).
Once verified, Agent/Owner selects &apos;Add Property&apos; and completes the multi-step listing form: property type, core details, media upload, amenities, and map location (Module 4).
Agent/Owner optionally uploads supporting documents (ownership papers, agreements) (Module 21).
Listing is saved as Draft, then submitted, entering &apos;Pending Approval&apos; status.
Admin reviews the listing in the Approval Queue, checking media, details, and documents (Module 22).
Admin approves (listing becomes Live and searchable) or rejects (with reason, returning to Agent/Owner for correction).
Agent/Owner receives a notification of the outcome (Module 12).
Live listing appears in Search Results (Module 5) and on the Map (Module 6), and may be considered for AI Recommendations (Module 23) and Featured placement (Module 22).

### Workflow: Communication and Offer Submission

1. Buyer/Tenant views a Property Details page and selects &apos;Contact Agent&apos;, opening a Chat conversation linked to that property (Module 7, Module 11).
Buyer/Tenant and Agent/Owner exchange messages, images, and documents in real time.
Buyer/Tenant submits an offer (sale offer or rental application) through the relevant action, recorded with status &apos;Pending&apos; (Module 16).
Agent/Owner reviews the offer and responds: Accept, Reject, or Counter (communicated via chat and/or a structured offer response).
If accepted, the system may prompt for a deposit payment (Module 17) to formalize the next step.
Both parties receive notifications at each status change (Module 12).

## 7. Data Requirements

This section summarizes the core data entities required to support the functional requirements above. These represent logical entities; the development team will translate them into a concrete database schema (e.g., Firestore collections or relational tables) during technical design.
7.1 Core Entities
 Entity Description Key Attributes (Examples) Users All registered accounts across roles id, name, email, phone, role, profile_image, verification_status Properties Property listings created by Agents/Owners id, title, description, type, purpose (sale/rent), price, area, bedrooms, bathrooms, location, status, amenities, images, videos, 360_tour, owner_id, agent_id Bookings Visit appointment records id, property_id, requester_id, agent_id, date, time, purpose, status Messages Chat messages between users id, conversation_id, sender_id, type (text/image/pdf/voice), content, timestamp, read_status Reviews Ratings and feedback id, target_type (property/agent), target_id, author_id, rating, comment, created_at Favorites Wishlist entries id, user_id, property_id, added_at Notifications System-generated alerts id, user_id, type, message, read_status, created_at Payments Transaction records id, user_id, type (booking_fee/deposit/membership), amount, status, related_id, created_at Cities Reference data for locations id, name, country Property Types Reference data for property categories id, name Amenities Reference data for amenities/features id, name, icon Agents Agent-specific profile extension user_id, agency_name, license_number, verification_documents Owners Owner-specific profile extension user_id, verification_documents News Articles and market content id, title, category, body, author, published_at Reports User-submitted reports on listings id, property_id, reporter_id, reason, status, created_at Documents Uploaded files (identity/property) id, owner_id, related_entity, type, file_url, uploaded_at

## 9. Out of Scope (Current Release)

- The following items are explicitly excluded from the current scope of this FRD. They may be considered for future releases and should be tracked separately in a product backlog.
Native mobile applications (iOS/Android) and mobile
- specific hardware features (biometric login, native push notifications) — covered separately in a mobile FRD if required
Integration with a live, production payment gateway (initial release uses simulated payments as defined in FR
- 6)
Legally binding e
- signature functionality for agreements and contracts
Multi
- currency support beyond the platform&apos;s primary operating currency
Advanced machine
- learning model training infrastructure for AI features; initial AI features (Module 23) use rule
- based or basic statistical approaches
Third
- party CRM or ERP integrations
Automated legal/regulatory compliance checks specific to individual jurisdictions
- Glossary
 Term Definition Admin Platform operator with full administrative privileges Agent Verified real estate professional who manages property listings Buyer User seeking to purchase a property Tenant User seeking to rent a property Property Owner User who lists their own property for sale or rent Listing A published property record visible to platform users Wishlist A user&apos;s collection of saved/favorited properties RBAC Role
- Based Access Control — restricting system access based on user role KYC Know Your Customer — identity verification process OTP One
- Time Password — a temporary code used for verification FRD Functional Requirements Document NFR Non
- Functional Requirement POI Point of Interest (e.g., school, hospital, park)
- Document Approval
This document requires review and sign
- off from the following stakeholders before development commences:
 Role Name Signature Date Product Owner Project Manager Lead Developer UI/UX Lead

