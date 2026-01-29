# PROJECT REPORT ON CRICKET SCORING AND TOURNAMENT MANAGEMENT SYSTEM

---

**Project Title:** Digital Cricket Scorer & Tournament Manager  
**Project Category:** Web Application (Information Technology)  
**Academic Year:** 2025-2026  
**Level:** Minor Project  

---

## TABLE OF CONTENTS

1.  **Introduction**
    *   1.1 Introduction of the Project (SRS)
    *   1.2 Problem Definition
    *   1.3 Objective of Project
    *   1.4 Scope of Project
2.  **System Study**
    *   2.1 Existing System
    *   2.2 Disadvantages of Existing System
    *   2.3 Proposed System
    *   2.4 Use Cases
3.  **Analysis & Design**
    *   3.1 Software/Hardware Requirement Specification
        *   3.1.1 Software Requirements
        *   3.1.2 Hardware Requirements
    *   3.2 GANTT Chart
    *   3.3 Design Diagrams
        *   3.3.1 Flowchart
        *   3.3.2 Data Flow Diagram (DFD)
        *   3.3.3 Entity Relationship (ER) Diagram
        *   3.3.4 UML Use Case Diagram
    *   3.4 Module Design and Organization
4.  **Testing & Validation**
    *   4.1 Test Plan
    *   4.2 Test Cases (Manual)
    *   4.3 Automation Testing Strategy
5.  **User Manual**
    *   5.1 Explanation of Key Functions
    *   5.2 Method of Implementation
        *   5.2.1 Input Forms
        *   5.2.2 Output Screens (Dashboards & Scorecards)
6.  **Conclusion**
    *   6.1 Project Conclusion
    *   6.2 Future Enhancements
7.  **References**

---

## 1. INTRODUCTION

### 1.1 Introduction of the Project (SRS)
The **Digital Cricket Scorer & Tournament Manager** is a comprehensive software solution designed to address the complexities of cricket match tracking and tournament logistics. Cricket, often referred to as a "game of numbers," generates a vast amount of data periodically—every delivery carries multiple attributes such as runs scored, batsman involved, bowler responsible, and potential extra runs or wickets. 

This project serves as a Digital Scoring Assistant that replaces the traditional paper-based methods with a high-fidelity digital interface. The Software Requirements Specification (SRS) defined here focuses on creating a "Single Source of Truth" for tournament data. By utilizing a reactive frontend architecture, the system ensures that any data point entered is immediately reflected across all related modules, such as the live scoreboard, bowler statistics, and the tournament standings.

#### Key Features in SRS:
*   **User Authentication:** (Planned) Secure login for tournament administrators.
*   **Real-time Synchronization:** Instant UI updates using React's state management.
*   **Offline First:** The application is designed to handle intermittent connectivity common in sports fields.
*   **Data Integrity:** Validation rules to ensure impossible scores (e.g., 8 runs on a single legal ball without extras) are flagged or prevented.

### 1.2 Problem Definition
The manual scoring of local cricket matches is fraught with challenges that often lead to disputes and organizational delays. The core problems identified include:
1.  **Complexity of 'Extras':** Managing the interaction between Wides, No Balls, and the subsequent 'Free Hits' or 'Penalty Runs' often confuses manual scorers.
2.  **Cumulative Calculation Error:** A single arithmetic error in the 5th over can propagate through the entire innings, leading to an incorrect final target.
3.  **Net Run Rate (NRR) Management:** NRR is the standard tie-breaker in cricket tournaments. Calculating it manually involves dividing cumulative runs by cumulative overs for all matches played by a team, which is extremely difficult to do on the fly.
4.  **Accessibility:** Spectators and distant team stakeholders have no way to track progress without calling the ground.

### 1.3 Objective of Project
The primary objective is to bridge the gap between amateur match organization and professional-grade statistics. Specific goals include:
*   **User-Centric Design:** Creating an interface that can be operated by someone with minimal technical knowledge but basic cricket understanding.
*   **Accuracy:** Eliminating human calculation errors through automated back-end logic.
*   **Transparency:** Providing a clear, audit-able history of every ball bowled in a match.
*   **Efficiency:** Reducing the time taken to generate tournament standings to zero.
*   **Scalability:** Designing the system to handle everything from a single local match to a 20-team league.

### 1.4 Scope of Project
The project covers the lifecycle of a cricket tournament:
*   **Pre-match Phase:** Setting tournament constraints (Overs, Players, Team Names).
*   **Match Phase:** Ball-by-ball recording, handling of innings transitions, and result declaration.
*   **Post-match Phase:** Updating tournament tables and archiving match data.
*   **Administrative Phase:** Managing team rosters and match schedules (Fixtures).

---

## 2. SYSTEM STUDY

### 2.1 Existing System
The domain of cricket scoring is currently split between:
1.  **Paper-based Scorecards:** Reliable in terms of power usage but inefficient for data processing.
2.  **Legacy Enterprise Software:** Complex systems used by national boards (e.g., BCCI/ICC) which are too expensive and complex for local needs.
3.  **Basic Mobile Apps:** Often cluttered with advertisements and lacking tournament-level management features.

### 2.2 Disadvantages of Existing System
*   **Lack of Integration:** Most free apps track individual matches but don't group them into a coherent tournament structure with a points table.
*   **Manual Hand-offs:** Data often has to be copied from a scorebook into a spreadsheet for tournament tracking, introducing a second point of potential human error.
*   **Ad-heavy UX:** Existing "free" solutions compromise the scorer's focus with intrusive advertisements.
*   **Poor Reliability:** Many web-based scorers lose data if the browser tab is accidentally closed or the phone battery dies.

### 2.3 Proposed System
The proposed application is a **Next.js-powered Single Page Application (SPA)** that prioritizes data persistence and user experience. 
*   **Modern Stack:** Leverages React for a dynamic UI and Tailwind CSS for a professional, "premium" feel (Glassmorphism, Dark Mode support).
*   **Atomic Updates:** Each ball event is treated as an atomic state change, ensuring that the total score is always a consistent derivation of the event history.
*   **Undo/Redo System:** Implements a stack-based history that allows the user to "Time Travel" back to any specific ball to correct an entry error.
*   **Dynamic Standings:** The Points Table is a live view that re-calculates NRR and points using the `Match` results stored in the system state.

### 2.4 Use Cases
*   **The Scorer:** The primary actor who interacts with the scoring console.
*   **The Tournament Director:** The actor responsible for setting up teams and scheduling fixtures.
*   **The Spectator:** A read-only actor who views the live scorecard and points table via a shared link.

---

## 3. ANALYSIS & DESIGN

### 3.1 Software/Hardware Requirement Specification

#### 3.1.1 Software Requirements
*   **Framework:** Next.js 14+ (App Router) for optimized performance and SEO.
*   **Language:** TypeScript (Strict Mode) to ensure data structures for `Match`, `Team`, and `Innings` are consistent.
*   **Styling:** Tailwind CSS with `lucide-react` for iconography.
*   **State Management:** React `useContext` for global tournament state and `useReducer` for complex scoring logic.
*   **Persistence:** `localStorage` for immediate persistence, with hooks for future SQL/NoSQL integration.

#### 3.1.2 Hardware Requirements
*   **Client Side:** Any device with a modern browser (Smartphone, Tablet, or PC).
*   **Server Side (Hosting):** Edge runtime (Vercel) for low-latency delivery.

### 3.2 GANTT Chart
(Detailed Breakdown)
*   **Phase 1 (Design):** Entity Relationship modeling, UI Wireframing (3 days).
*   **Phase 2 (Core Logic):** Implementation of the `Match` scoring engine (7 days).
*   **Phase 3 (Tournament):** Points table logic, NRR algorithms, Fixture generation (5 days).
*   **Phase 4 (UI/UX):** Implementation of "Premium" components, animations, and responsiveness (5 days).
*   **Phase 5 (Testing):** Simulation of edge cases (Ties, All-outs, Rain-affected math scenarios) (4 days).

### 3.3 Design Diagrams

#### 3.3.1 Detailed Flowchart: Match Workflow
```mermaid
graph TD
    Start[Start Match] --> Toss[Record Toss Winner/Choice]
    Toss --> Innings1[First Innings Starts]
    Innings1 --> Scoring1[Scoring Ball by Ball]
    Scoring1 --> Check1{Target Reached or All-out or Overs Done?}
    Check1 -- No --> Scoring1
    Check1 -- Yes --> InningsBreak[Innings Break]
    InningsBreak --> Innings2[Second Innings Starts]
    Innings2 --> Scoring2[Scoring Ball by Ball]
    Scoring2 --> Check2{Target Passed or All-out or Overs Done?}
    Check2 -- No --> Scoring2
    Check2 -- Yes --> MatchEnd[End Match & Declare Winner]
    MatchEnd --> UpdateTable[Update Tournament Standings]
```

#### 3.3.2 Entity Relationship (ER) Diagram
The data model follows a relational-like structure even though it is stored in JSON format within `localStorage`.

```mermaid
erDiagram
    TOURNAMENT ||--o{ TEAM : contains
    TOURNAMENT ||--o{ MATCH : schedules
    TEAM ||--o{ PLAYER : has
    MATCH ||--|| SCORECARD : records
    SCORECARD ||--o{ INNINGS : consists-of
    INNINGS ||--o{ EVENT : logs
    
    TEAM {
        string id PK
        string name
        string color
    }
    MATCH {
        string id PK
        string teamAId FK
        string teamBId FK
        status matchStatus
        int totalOvers
        string winnerId
    }
    INNINGS {
        string teamId FK
        int runs
        int wickets
        int ballsFaced
        string[] history
    }
```

#### 3.3.3 Class Diagram (TypeScript Interfaces)
The following UML class diagram represents the core TypeScript interfaces that define the system's type safety and object structure.

```mermaid
classDiagram
    class Match {
        +String id
        +String teamAId
        +String teamBId
        +MatchStatus status
        +int totalOvers
        +Map innings
        +String winnerId
        +calculateResult()
    }
    class Innings {
        +String teamId
        +int runs
        +int wickets
        +int ballsFaced
        +BallEvent[] history
    }
    class TeamStats {
        +int played
        +int won
        +int lost
        +float nrr
        +int points
    }
    Match *-- Innings
    Innings ..> BallEvent
    TeamStats --|> Team
```

#### 3.3.4 Sequence Diagram: Scoring a Delivery
This diagram illustrates the flow of data when a scorer clicks the "Run" button in the Live Match console.

```mermaid
sequenceDiagram
    participant User
    participant Page as MatchPage (UI)
    participant State as MatchState (Storage)
    participant Logic as ScoringLogic (Util)
    
    User->>Page: Click "4 Runs"
    Page->>Logic: validateBall(event)
    Logic-->>Page: ballIsValid
    Page->>State: updateInnings(runs: 4)
    State->>State: pushToHistory('4')
    State-->>Page: newMatchState
    Page->>User: Update Scoreboard UI
```

#### 3.3.5 Data Flow Diagram (DFD Level 1)
1.  **User Interface Layer**: Captures click events from the scoring grid.
2.  **Logic Processing Layer**: Determines if the ball is legal, updates totals, and checks for innings/match completion.
3.  **Persistence Layer**: Syncs the updated JSON object to `window.localStorage`.
4.  **Standings Layer**: Reads all match files to recalculate the Points Table.

### 3.4 Module Design and Organization
The application is structured into a **Component Tree** to maximize reusability:

1.  **Layout Module:** Handles the high-level navigation (Dashboard/Match/Standings tabs).
2.  **Setup Wizard:** A stateful multi-step form for tournament initialization.
3.  **Scoring Console:**
    - `ScoreboardHeader`: Displays summary (Runs/Wickets/Overs).
    - `BallInputGrid`: Numeric and special action buttons.
    - `RecentHistoryLog`: Scrollable list of recent events with delete/undo capability.
4.  **Reporting Module:**
    - `PointsTableComponent`: Logic to sort teams by points and then NRR.
    - `MatchSummaryCard`: Post-match visual summary.

### 3.5 Algorithm Specification

#### 3.5.1 Net Run Rate (NRR) Calculation
NRR is calculated using the following formula:
`NRR = (Total Runs Scored / Total Overs Faced) - (Total Runs Conceded / Total Overs Bowled)`

**Edge Case Handling:**
- **All Out:** If a team is bowled out before their full quota of overs, the calculation uses the *total* overs they were scheduled to play (e.g., 20.0 overs) rather than the actual overs faced (e.g., 14.2 overs).
- **Incomplete Matches:** Abandoned or drawn matches do not contribute to NRR calculations to prevent skewing.

#### 3.5.2 Undo/Redo Engine
The system implements a **Stack-based State Recovery**:
- Each `Innings` object contains a `history` array.
- When a ball is recorded, the string representation (e.g., "WD", "W", "2") is pushed to the stack.
- When "Undo" is triggered, the last element is popped.
- **State Re-derivation:** Instead of subtracting values (which is prone to floating-point errors), the system iterates through the remaining history stack to re-derive the total score, wickets, and balls from scratch. This ensures 100% calculation accuracy after an undo.

### 3.6 UI/UX Design Strategy & Tech Justification

#### 3.6.1 Atomic Design Principles
The UI is built using the **Atomic Design** workbook approach:
- **Atoms:** Custom styled buttons (numeric, action), toggle switches, and typography tokens.
- **Molecules:** Ball entry groups, scoreboard rows.
- **Organisms:** The complete scoring console, the points table grid.
- **Templates:** The main dashboard layout with a fixed sidebar/navigation.

#### 3.6.2 Technical Justification for Next.js & Tailwind
1.  **Next.js (App Router):** Chosen for its excellent routing capabilities and the ability to pre-render pages. The "Fast Refresh" during development allowed for rapid iteration of the scoring logic.
2.  **Tailwind CSS:** Essential for achieving a "Premium" look without writing thousands of lines of custom CSS. It allows for efficient responsive design using utility classes (e.g., `grid-cols-1 md:grid-cols-2`).
3.  **TypeScript:** Since cricket scoring involves many edge cases (e.g., a Wide + a Run-out), TypeScript's union types and interfaces ensure that we never process an undefined or null state, preventing mid-match crashes.
4.  **Local Storage:** By avoiding a complex database for the minor project phase, we achieved zero-latency "saves," providing a snappy experience for the scorer on the field.

---

## 4. TESTING & VALIDATION

### 4.1 Test Plan
The test plan involves three tiers:
1.  **Unit Testing:** Validating that `totalScore = sum(balls) + extras`.
2.  **Integration Testing:** Ensuring the Points Table correctly reflects the outcome of a finished match.
3.  **User Acceptance Testing (UAT):** Verifying the UI remains usable under bright sunlight (testing contrast and button sizes).

### 4.2 Test Cases (Exhaustive)

| Test ID | Module | Scenario | Expected Behavior |
| :--- | :--- | :--- | :--- |
| TC_SEC_01 | Scoring | 6 runs on a No-ball | 7 runs added (6+1 penalty), ball not counted, next ball is Free Hit. |
| TC_SEC_02 | Scoring | Wicket on a Wide | Wicket counted, 1 run added to extras, ball not counted. |
| TC_TOU_01 | Tournament | Team A wins by 100 runs | NRR for Team A increases significantly; Team B decreases. |
| TC_SYS_01 | Persistence | Refresh page mid-match | All scores, history, and state must persist via LocalStorage. |
| TC_UI_01 | UI/UX | Mobile Viewport | All numeric buttons must be within thumb-reach (bottom-tier layout). |

---

## 5. USER MANUAL

### 5.1 Explanation of Key Functions
*   **Match Control Center:** The heart of the app where the current batsman, bowler, and score are displayed.
*   **Event Log:** A scrollable list of recent balls. Clicking an event allows the user to see details or initiate an "Edit".
*   **Points Table (The 'Standings' Tab):** Automatically sorted by Points, then NRR.
*   **Global Settings:** Change tournament name or adjust overs mid-tournament if necessary (e.g., due to rain).

### 5.2 Method of Implementation

#### 5.2.1 Input Forms
The system uses "Controlled Components" in React to handle inputs.
*   **Form Validation:** Prevents negative overs or zero-player teams.
*   **Interactive Buttons:** Haptic-feedback styled buttons for physical feel on touch screens.

#### 5.2.2 Output Screens (Dashboards)
*   **Visual Scoreboard:** Uses large typography for core numbers (Runs/Wickets) to be visible from a distance.
*   **Progressive Bars:** Visual representation of overs completed vs total overs.

---

## 6. CONCLUSION

### 6.1 Project Conclusion
This project demonstrates the power of modern web technologies in transforming a traditional sports administrative task. By focusing on **Type Safety (TypeScript)** and **Responsive Design (Tailwind/Next.js)**, the Digital Cricket Scorer provides a reliable, high-performance tool that rivals professional systems. The implementation of automated NRR tracking and a robust undo system addresses the most significant pain points of tournament organizers.

### 6.2 Future Enhancements
*   **Cloud Hosting:** Move from local storage to a centralized database for multi-user real-time viewing.
*   **Social Integration:** "Share Score" buttons for WhatsApp/Twitter.
*   **Historical Data:** Archiving past tournaments for long-term player career tracking.
*   **AI Commentary:** Using LLMs to generate text-based commentary based on match patterns (e.g., "Team A is struggling to find boundaries in the middle overs").

---

## 7. REFERENCES
1.  **React Documentaton:** [react.dev](https://react.dev)
2.  **Next.js 14 App Router Patterns:** [nextjs.org/docs](https://nextjs.org/docs)
3.  **Standard Cricket Rules (MCC Laws):** For wide/no-ball scoring logic.
4.  **NRR Calculation Logic:** Mathematical formulas used by international cricket boards.
