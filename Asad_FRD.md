# Functional Requirements Document (FRD) — Asad

> [w:tblPr] **Note:** This Functional Requirements Document contains the functional specifications for the Property Listing, visit booking, dashboards, checkout, and Mortgage Calculator modules of the EstateHub Web App, assigned to **Asad**.

## Assigned Modules Summary

- **Module 4 — Property Listing** (Section 4.4)
- **Module 10 — Property Visit Booking** (Section 4.10)
- **Module 14 — Agent Dashboard** (Section 4.14)
- **Module 15 — Owner Dashboard** (Section 4.15)
- **Module 17 — Payments** (Section 4.17)
- **Module 18 — Mortgage Calculator** (Section 4.18)

---

## Module 4 — Property Listing

**Description:** Enables Agents and Property Owners to create and manage property listings with rich media, structured attributes, and location data.

### Web Pages
- Property Listing — Create (multi-step form)
- Property Listing — Edit
- My Listings (list/grid view with status filters)
- Media Upload / Manage (images, videos, 360° tour)

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-4.1** | The system shall allow Agents and Property Owners to create a new property listing by selecting a property type from: House, Apartment, Flat, Villa, Commercial, Office, Land, Farm House. |
| **FR-4.2** | The system shall require the following core fields for every listing: title, description, price, area, location (address + map pin), property type, and listing purpose (Sale or Rent). |
| **FR-4.3** | The system shall capture residential-specific fields where applicable: bedrooms, bathrooms, parking, floor number/total floors, furnished status. |
| **FR-4.4** | The system shall allow upload of multiple images per property (minimum 1, recommended up to 20), with drag-and-drop reordering and a designated cover image. |
| **FR-4.5** | The system shall allow upload of one or more property videos (e.g., MP4 format, with a maximum file size limit). |
| **FR-4.6** | The system shall allow embedding or uploading a 360° virtual tour link or file. |
| **FR-4.7** | The system shall allow association of one or more amenities (from the managed amenities list) with a listing. |
| **FR-4.8** | The system shall allow assignment of an agent to a listing (for Property Owners who work with agents). |
| **FR-4.9** | The system shall save listings as &apos;Draft&apos; until the creator explicitly submits them, and shall set submitted listings to &apos;Pending Approval&apos; status. |
| **FR-4.10** | The system shall display listing status (Draft, Pending Approval, Approved/Live, Rejected, Expired, Sold/Rented) in &apos;My Listings&apos;. |
| **FR-4.11** | The system shall allow editing of a listing&apos;s details, with edited listings (after being live) re-entering &apos;Pending Approval&apos; for material changes (price, location, type) as defined by Admin configuration. |
| **FR-4.12** | The system shall allow Agents/Owners to mark a listing as &apos;Sold&apos; or &apos;Rented&apos;, removing it from active search results while retaining it in historical records. |
| **FR-4.13** | The system shall allow Agents/Owners to delete a listing, with a confirmation prompt and soft-delete (recoverable for a defined retention period). |
| **FR-4.14** | The system shall enforce maximum file size and supported formats for images (JPG, PNG, WEBP) and videos (MP4), displaying clear error messages for invalid uploads. |

### Business Rules
- Only verified Agents and Property Owners may publish listings; unverified accounts can save listings as Draft only
- Listings must be approved by an Admin before appearing in public search results (see Module 22)
- A listing must have a valid map location (latitude/longitude) before it can be submitted for approval


---

## Module 10 — Property Visit Booking

**Description:** Manages the scheduling, confirmation, and lifecycle of property visit appointments between Buyers/Tenants and Agents/Owners.

### Web Pages
- Schedule Visit (form/modal, accessed from Property Details)
- My Bookings page (Buyer/Tenant view)
- Booking Requests page (Agent/Owner view)
- Booking Details view

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-10.1** | The system shall allow Buyers/Tenants to request a property visit by selecting a preferred date, time slot, and purpose (e.g., general viewing, second visit, inspection). |
| **FR-10.2** | The system shall allow selection of a specific agent for the visit where multiple agents are associated with a listing, or default to the primary listing agent/owner. |
| **FR-10.3** | The system shall display available time slots based on the agent&apos;s/owner&apos;s configured availability, preventing double-booking of the same slot. |
| **FR-10.4** | The system shall set the initial status of a new booking request to &apos;Pending&apos;. |
| **FR-10.5** | The system shall allow Agents/Owners to change a booking&apos;s status to &apos;Confirmed&apos; or &apos;Cancelled&apos;, with an optional message to the requester. |
| **FR-10.6** | The system shall allow either party to mark a confirmed booking as &apos;Completed&apos; after the scheduled date/time has passed. |
| **FR-10.7** | The system shall allow Buyers/Tenants to cancel or reschedule a pending or confirmed booking, subject to a configurable cancellation window. |
| **FR-10.8** | The system shall send notifications to both parties on booking creation, confirmation, cancellation, and reminders ahead of the scheduled time (see Module 12). |
| **FR-10.9** | The system shall display a list of all bookings with filters by status (Pending, Confirmed, Cancelled, Completed) and date range. |

### Business Rules
- A booking cannot be scheduled for a date/time in the past
- Cancelled bookings are retained in history for reporting purposes and are not permanently deleted


---

## Module 14 — Agent Dashboard

**Description:** A centralized workspace for Agents to manage listings, leads, bookings, earnings, and performance analytics.

### Web Pages
- Agent Dashboard — Overview
- My Listings (Agent view)
- Leads page
- Bookings page (Agent view)
- Earnings page
- Agent Analytics page

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-14.1** | The system shall display a dashboard overview summarizing: active listings count, pending bookings, new leads, and recent earnings. |
| **FR-14.2** | The system shall allow Agents to add a new property listing directly from the dashboard (linking to Module 4). |
| **FR-14.3** | The system shall allow Agents to edit, delete, and manage media for their existing listings. |
| **FR-14.4** | The system shall display a &apos;Leads&apos; page listing all inquiries (chat initiations, offers, visit requests) associated with the Agent&apos;s listings, with filters by listing and date. |
| **FR-14.5** | The system shall display a &apos;Bookings&apos; page showing all visit requests for the Agent&apos;s listings, with the ability to confirm/cancel (linking to Module 10). |
| **FR-14.6** | The system shall display an &apos;Earnings&apos; page summarizing commission or fee income associated with completed transactions, with breakdowns by listing and time period. |
| **FR-14.7** | The system shall display Agent-specific analytics including: listing views over time, leads generated, conversion rate (views to bookings), and most-viewed listings (see Module 19). |


---

## Module 15 — Owner Dashboard

**Description:** A centralized workspace for Property Owners to manage their listings, visitor activity, and revenue.

### Web Pages
- Owner Dashboard — Overview
- My Properties (Owner view)
- Requests page
- Visitors page
- Revenue page

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-15.1** | The system shall display a dashboard overview summarizing: total properties listed, active bookings, pending requests, and total revenue to date. |
| **FR-15.2** | The system shall allow Owners to manage (add/edit/delete) their property listings (linking to Module 4). |
| **FR-15.3** | The system shall display a &apos;Requests&apos; page showing all incoming visit requests and offers for the Owner&apos;s properties. |
| **FR-15.4** | The system shall display a &apos;Visitors&apos; page showing analytics on who has viewed or saved the Owner&apos;s properties (aggregated, privacy-respecting view counts and demographics where available). |
| **FR-15.5** | The system shall display a &apos;Revenue&apos; page tracking income from rent payments, sale proceeds, or deposits associated with the Owner&apos;s properties, with monthly/yearly breakdowns. |
| **FR-15.6** | The system shall allow Owners to optionally assign or unassign an Agent to manage a specific listing on their behalf. |


---

## Module 17 — Payments

**Description:** Manages monetary transactions including visit booking fees, deposits, and premium membership subscriptions. For an initial release/portfolio context, payments may be simulated; the functional flow remains identical for future integration with a live payment gateway.

### Web Pages
- Payment Checkout page/modal
- Payment History page
- Invoices page
- Premium Membership / Plans page

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-17.1** | The system shall allow users to pay a booking fee (where configured) to confirm a property visit appointment. |
| **FR-17.2** | The system shall allow users to pay a property deposit through the platform when an offer is accepted, recording the transaction against the relevant booking/offer. |
| **FR-17.3** | The system shall allow Agents and Property Owners to subscribe to a Premium Membership plan that unlocks enhanced features (e.g., featured listings, extra listing slots, advanced analytics). |
| **FR-17.4** | The system shall display a Payment History page listing all transactions with date, amount, type (Booking Fee, Deposit, Membership), and status (Success, Failed, Refunded, Simulated). |
| **FR-17.5** | The system shall generate a downloadable invoice/receipt (PDF) for each successful transaction. |
| **FR-17.6** | Where payments are simulated, the system shall clearly label all transactions as &apos;Simulated&apos; / &apos;Demo&apos; in the UI and invoices, and shall not process real card or bank details. |
| **FR-17.7** | When a live payment gateway is integrated, the system shall support at minimum: credit/debit card payments and one regional digital wallet, with PCI-DSS-compliant handling (no raw card data stored on platform servers). |
| **FR-17.8** | The system shall send a payment confirmation notification and email receipt upon successful transaction. |


---

## Module 18 — Mortgage Calculator

**Description:** An interactive tool that estimates monthly mortgage/loan payments based on user-provided financial parameters.

### Web Pages
- Mortgage Calculator (standalone page and embedded widget on Property Details)

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-18.1** | The system shall allow users to input: property price (or loan amount), down payment, annual interest rate, and loan duration (in years). |
| **FR-18.2** | The system shall calculate and display the estimated monthly payment using standard amortization formulas. |
| **FR-18.3** | The system shall display a breakdown of total interest payable over the loan term versus total principal. |
| **FR-18.4** | The system shall allow inclusion of estimated extra charges (e.g., insurance, property tax, service fees) in the monthly payment estimate. |
| **FR-18.5** | The system shall update calculation results in real-time as the user adjusts input values (sliders or input fields). |
| **FR-18.6** | When accessed from a Property Details page, the system shall pre-fill the property price field with the listing&apos;s price. |
| **FR-18.7** | The system shall display a clear disclaimer that calculator results are estimates only and do not constitute financial advice or a loan offer. |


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

