# Functional Requirements Document (FRD) — Tariq

> [w:tblPr] **Note:** This Functional Requirements Document contains the functional specifications for the Discovery, Profile, Settings, and Wishlist modules of the EstateHub Web App, assigned to **Tariq**.

## Assigned Modules Summary

- **Module 2 — User Profile** (Section 4.2)
- **Module 6 — Maps &amp; Location Discovery** (Section 4.6)
- **Module 8 — Wishlist** (Section 4.8)
- **Module 9 — Property Comparison** (Section 4.9)
- **Module 20 — News &amp; Market Insights** (Section 4.20)
- **Module 24 — Settings** (Section 4.24)

---

## Module 2 — User Profile

**Description:** Allows users to manage their personal information, profile image, identity verification documents, and preferences.

### Web Pages
- Profile (view) page
- Edit Profile page
- Upload/Change Profile Image (modal or section within Edit Profile)
- Verification status page (for Agents and Property Owners)
- Documents page (upload/view CNIC/ID, certifications)
- Preferences page (notification and communication preferences)

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-2.1** | The system shall display the user&apos;s profile information including name, phone, email, address, profile picture, and role. |
| **FR-2.2** | The system shall allow users to edit their name, phone number, address, and profile picture. |
| **FR-2.3** | The system shall allow users to upload a profile picture in JPG, PNG, or WEBP format, with automatic resizing/cropping to a standard avatar size. |
| **FR-2.4** | The system shall allow Agents and Property Owners to upload identity verification documents (CNIC/ID, business license where applicable). |
| **FR-2.5** | The system shall display the verification status (Pending, Verified, Rejected) for Agents and Property Owners, with a reason if rejected. |
| **FR-2.6** | The system shall allow users to set notification preferences (email, in-app, SMS where applicable) per notification category. |
| **FR-2.7** | The email address may only be changed through a verified email-change flow that requires re-confirmation of the new address. |
| **FR-2.8** | The system shall mask sensitive fields (e.g., CNIC/ID number) by default, showing only the last few digits, with an option to reveal. |

### Business Rules
- Profile changes that affect verification status (e.g., re-uploading CNIC) shall reset the verification status to Pending and notify the Admin
- Buyers and Tenants are not required to upload identity documents unless initiating a transaction that requires KYC


---

## Module 6 — Maps &amp; Location Discovery

**Description:** Provides map-based visualization of properties and surrounding points of interest using a mapping provider (e.g., Google Maps Platform).

### Web Pages
- Map View (integrated within Search Results page)
- Property Details — Location section (embedded map)

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-6.1** | The system shall display search results as pins on an interactive map, synchronized with the list/grid view (hovering or selecting a listing highlights its pin). |
| **FR-6.2** | The system shall display a single property&apos;s location as a pin on a map within the Property Details page. |
| **FR-6.3** | The system shall allow users to toggle visibility of nearby points of interest: Schools, Hospitals, Restaurants, Mosques, and Parks. |
| **FR-6.4** | The system shall allow users to draw a custom search radius on the map, filtering listings to those within the drawn area. |
| **FR-6.5** | The system shall allow users to pan and zoom the map, dynamically updating visible listings to those within the current map bounds (&apos;search this area&apos;). |
| **FR-6.6** | The system shall display clustering of pins when multiple listings are in close proximity at lower zoom levels. |
| **FR-6.7** | The system shall provide directions/navigation links from a property&apos;s location to the user&apos;s current location or a specified starting point. |


---

## Module 8 — Wishlist

**Description:** Allows Buyers and Tenants to save properties of interest, organize them, and receive alerts on price changes.

### Web Pages
- Wishlist / Saved Properties page

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-8.1** | The system shall allow Buyers and Tenants to add or remove a property from their wishlist using a single-click toggle (e.g., heart icon) available on listing cards and the details page. |
| **FR-8.2** | The system shall display all wishlisted properties in a dedicated page, with the same card layout used in search results. |
| **FR-8.3** | The system shall allow users to select multiple wishlisted properties and add them to the Comparison tool (Module 9). |
| **FR-8.4** | The system shall send a notification (and optional email) to the user when the price of a wishlisted property changes (increase or decrease). |
| **FR-8.5** | The system shall indicate within the wishlist if a saved property has changed status (e.g., now Sold/Rented, or removed by the lister) and offer to remove it. |
| **FR-8.6** | The system shall allow users to sort their wishlist by date added, price, or location. |


---

## Module 9 — Property Comparison

**Description:** Enables side-by-side comparison of multiple properties across key attributes to support decision-making.

### Web Pages
- Property Comparison page

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-9.1** | The system shall allow users to compare between 2 and 4 properties simultaneously in a side-by-side table layout. |
| **FR-9.2** | The system shall display the following attributes in the comparison: cover image, price, area, bedrooms, bathrooms, location/city, amenities, and average rating. |
| **FR-9.3** | The system shall visually highlight the best value in each comparable row (e.g., lowest price, most bedrooms) where meaningful. |
| **FR-9.4** | The system shall allow users to remove a property from the comparison or add a new property without leaving the comparison page. |
| **FR-9.5** | The system shall provide direct links from each compared property to its full Property Details page. |
| **FR-9.6** | The system shall persist the user&apos;s comparison selection across a session, clearing it upon explicit user action or logout. |


---

## Module 20 — News &amp; Market Insights

**Description:** A content hub for real estate news, market trends, investment tips, and government policy updates relevant to users.

### Web Pages
- News Listing page
- News Article Detail page
- News Management (Admin — see Module 22)

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-20.1** | The system shall display a list of news articles organized by category: Real Estate News, Market Trends, Investment Tips, Government Policies. |
| **FR-20.2** | The system shall allow users to filter news by category and search by keyword. |
| **FR-20.3** | The system shall display a full article detail page including title, publish date, author/source, body content (with images), and related articles. |
| **FR-20.4** | The system shall allow users to share articles via a shareable link. |
| **FR-20.5** | The system shall allow Admins to create, edit, publish, unpublish, and delete news articles (see Module 22). |


---

## Module 24 — Settings

**Description:** Provides users with control over platform preferences, security, privacy, and account lifecycle.

### Web Pages
- Settings page (with sections: General, Notifications, Security, Privacy, Account)

### Functional Requirements

| Requirement ID | Description |
|---|---|
| **FR-24.1** | The system shall allow users to select their preferred display language from a supported language list. |
| **FR-24.2** | The system shall allow users to toggle between Light Mode and Dark Mode, persisting the preference across sessions. |
| **FR-24.3** | The system shall provide notification preference controls as detailed in Module 12 and Module 2. |
| **FR-24.4** | The system shall provide security controls including changing password, enabling/disabling 2FA, and viewing active login sessions with the ability to revoke a session. |
| **FR-24.5** | The system shall provide privacy controls allowing users to manage visibility of their profile information (e.g., phone number visible to matched leads only vs. publicly). |
| **FR-24.6** | The system shall allow users to request account deletion, presenting a confirmation step that explains data retention/removal implications, with a grace period before permanent deletion. |
| **FR-24.7** | Upon account deletion, the system shall anonymize or remove personally identifiable information while retaining non-identifying transactional records as required for legal/financial record-keeping. |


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

