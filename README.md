# VectorShift Frontend & Backend Assessment

This repository contains the completed implementation for the VectorShift Frontend Technical Assessment.  
It includes a React-based node editor frontend and a FastAPI backend used to analyze the created pipeline.

***

## Table of Contents

- [Overview](#overview)  
- [Tech Stack](#tech-stack)  
- [Project Structure](#project-structure)  
- [Getting Started](#getting-started)  
  - [Prerequisites](#prerequisites)  
  - [Installation](#installation)  
  - [Running the Frontend](#running-the-frontend)  
  - [Running the Backend](#running-the-backend)  
- [Features by Assessment Part](#features-by-assessment-part)  
  - [Part 1: Node Abstraction](#part-1-node-abstraction)  
  - [Part 2: Styling](#part-2-styling)  
  - [Part 3: Text Node Logic](#part-3-text-node-logic)  
  - [Part 4: Backend Integration](#part-4-backend-integration)  
- [How to Use the App](#how-to-use-the-app)  
- [Implementation Details](#implementation-details)  
  - [Base Node Design](#base-node-design)  
  - [Dynamic Text Node Logic](#dynamic-text-node-logic)  
  - [DAG Check Algorithm](#dag-check-algorithm)  
- [Potential Improvements](#potential-improvements)

***

## Overview

This project implements an interactive pipeline builder where users can drag and drop nodes, connect them, and submit the resulting graph to a backend service.  
The backend returns the number of nodes, number of edges, and whether the resulting graph is a directed acyclic graph (DAG).

The assessment is split into four main parts:

1. Node abstraction and reusability  
2. Visual styling and UI polish  
3. Advanced logic for the Text node (auto-resize + dynamic input handles)  
4. Full frontend–backend integration with a DAG check

***

## Tech Stack

**Frontend**

- React  
- React Flow  
- Zustand (state management)  
- JavaScript (no TypeScript required)  

**Backend**

- Python  
- FastAPI  
- Uvicorn (ASGI server)  

***

## Project Structure

Approximate structure (only key files shown):

```bash
.
├── frontend
│   ├── package.json
│   └── src
│       ├── App.js
│       ├── index.js
│       ├── index.css
│       ├── store.js
│       ├── toolbar.js
│       ├── draggableNode.js
│       ├── submit.js
│       ├── ui.js
│       └── nodes
│           ├── BaseNode.js
│           ├── inputNode.js
│           ├── outputNode.js
│           ├── textNode.js
│           ├── llmNode.js
│           ├── mathNode.js
│           ├── conditionNode.js
│           ├── delayNode.js
│           ├── formatterNode.js
│           └── apiNode.js
└── backend
    ├── main.py
    └── requirements.txt (optional)
```

***

## Getting Started

### Prerequisites

- Node.js (LTS recommended)  
- npm or yarn  
- Python 3.9+  
- `pip` (or another Python package manager)

***

### Installation

Clone the repository:

```bash
git clone <your-repo-url>
cd <your-repo-folder>
```

***

### Running the Frontend

1. Navigate to the frontend folder:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm start
   ```

4. The app should be available at:

   ```text
   http://localhost:3000
   ```

***

### Running the Backend

1. Navigate to the backend folder:

   ```bash
   cd backend
   ```

2. Install dependencies (if you have a `requirements.txt`):

   ```bash
   pip install -r requirements.txt
   ```

   Or manually:

   ```bash
   pip install fastapi uvicorn
   ```

3. Run the FastAPI server:

   ```bash
   uvicorn main:app --reload --port 8000
   ```

4. The API root should be available at:

   ```text
   http://localhost:8000
   ```

***

## Features by Assessment Part

### Part 1: Node Abstraction

**Goal:** Avoid copy–paste and make new nodes easy to create.

**Implemented Solution:**

- A reusable `BaseNode` component in `frontend/src/nodes/BaseNode.js` that handles:
  - Node container layout
  - Title rendering
  - Input handles
  - Output handles
  - Shared styling
- Existing nodes refactored to use `BaseNode`:
  - `inputNode.js`
  - `outputNode.js`
  - `textNode.js`
  - `llmNode.js`
- Five new nodes implemented using the same abstraction:
  - `MathNode` (`mathNode.js`)
  - `ConditionNode` (`conditionNode.js`)
  - `DelayNode` (`delayNode.js`)
  - `FormatterNode` (`formatterNode.js`)
  - `APINode` (`apiNode.js`)

All nodes are registered in `ui.js` via the `nodeTypes` map and made available in the toolbar.

***

### Part 2: Styling

**Goal:** Create a unified, visually appealing UI.

**Key styling decisions:**

- Global styles in `index.css`:
  - Modern background gradient
  - Clean typography
  - Styled scrollbars
  - Global input/select/textarea styling
- `BaseNode`:
  - Color-coded headers by node type
  - Rounded corners, shadows, and hover transitions
  - Styled handles for inputs and outputs
- `draggableNode.js`:
  - Gradient node buttons in the toolbar
  - Hover animations and color coding per node type
- `toolbar.js`:
  - Vertical sidebar layout with grouped sections
  - “Node Library” header and node category labels
- `App.js`:
  - Two-column layout: sidebar (toolbar) and main content (canvas + submit)
  - Title header (“VectorShift Pipeline Builder”) with gradient text
- `ui.js`:
  - React Flow canvas styled with rounded corners and shadow
  - Customized `Background`, `MiniMap`, and `Controls`

The result is a cohesive, modern pipeline builder interface without needing extra CSS frameworks.

***

### Part 3: Text Node Logic

**Goal:** Enhance the Text node so that it:

1. Auto-resizes based on user input.  
2. Detects variables in `{{variableName}}` form and creates corresponding input handles.

**Implementation (`textNode.js`):**

- Internal state:
  - `currText` – controlled textarea value.
  - `variables` – list of detected variable names.
- Variable detection:
  - Uses a regex like `\{\{(\s*\w+\s*)\}\}` to find all instances of `{{var}}`.
  - Trims whitespace and deduplicates variable names.
- Dynamic handles:
  - For each variable, the node generates a left input handle via `inputs` prop to `BaseNode`.
  - A single right output handle remains for the processed text.
- Auto-resizing:
  - Node height increases based on the length of `currText` (with upper bounds to avoid overly large nodes).
  - The textarea is styled and allowed to grow while keeping the node visually balanced.
- UX enhancements:
  - A small “Variables” section under the textarea lists currently detected variables with pill-style badges.

This behavior matches the requirement that variables in double curly brackets dynamically create handles on the left side of the Text node.

***

### Part 4: Backend Integration

**Goal:** Send the current pipeline to the backend and display an analysis result.

#### Frontend: Submit Button (`submit.js`)

- The `SubmitButton` component reads `nodes` and `edges` from the global store (`store.js` with Zustand).
- On click:
  - Sends a `POST` request to:

    ```text
    http://localhost:8000/pipelines/parse
    ```

  - Payload format:

    ```json
    {
      "nodes": [...],
      "edges": [...]
    }
    ```

  - Expects a JSON response:

    ```json
    {
      "num_nodes": <int>,
      "num_edges": <int>,
      "is_dag": <bool>
    }
    ```

  - Displays an alert to the user:

    ```text
    Pipeline Analysis:

    Number of Nodes: X
    Number of Edges: Y
    Is DAG: Yes/No
    ```

- Basic error handling is included (e.g., if the backend is not running).

#### Backend: FastAPI (`main.py`)

- `Pipeline` Pydantic model with `nodes` and `edges` fields (both lists).
- `/pipelines/parse` endpoint:
  - Accepts a `POST` request with the pipeline data.
  - Computes:
    - `num_nodes` – length of `nodes` list.
    - `num_edges` – length of `edges` list.
    - `is_dag` – Boolean result of DAG check.
  - Returns the expected JSON structure.

- CORS is configured to allow requests from `http://localhost:3000` so the frontend can communicate with the backend during development.

***

## How to Use the App

1. Start the backend (`uvicorn main:app --reload --port 8000`).  
2. Start the frontend (`npm start` in the `frontend` directory).  
3. Open `http://localhost:3000` in your browser.  
4. From the left sidebar (Node Library), drag nodes onto the canvas:
   - Inputs, Outputs, Text, LLM, Math, Condition, Delay, Formatter, API, etc.
5. Connect nodes by dragging from output handles (right) to input handles (left).  
6. For the Text node:
   - Type content like `Hello {{name}} from {{city}}`.
   - Watch new left handles appear for `name` and `city`.
   - Observe the node grow as the text becomes longer.
7. When the pipeline is ready, click **“Submit Pipeline”**:
   - An alert will show the number of nodes, edges, and whether the graph is a DAG.

***

## Implementation Details

### Base Node Design

- Single abstraction handling:
  - Title bar with dynamic color per node type.
  - Automatic vertical spacing of multiple input/output handles.
  - Shared layout and theming.
- Nodes only define:
  - `title`
  - `inputs` and `outputs` configuration
  - Custom inner content (fields, labels, texts)

This keeps each node file small, focused, and easy to reason about.

***

### Dynamic Text Node Logic

- Regex-based detection:
  - Identifies patterns of the form `{{variable}}`.
  - Ignores malformed or partial braces.
- Maintains a unique set of variable names per node.
- For each variable:
  - Adds a left-side input connection point via the `inputs` prop to `BaseNode`.
- Layout reacts to text length, making the node more readable when the user types longer instructions.

***

### DAG Check Algorithm

- Uses a standard topological-sort-based algorithm (Kahn’s algorithm):
  - Builds an adjacency list from edges (`source` → `target`).
  - Computes in-degrees for each node.
  - Repeatedly removes nodes with in-degree 0, decrementing neighbors’ in-degrees.
  - If the number of processed nodes equals the number of total nodes, the graph is a DAG.
  - Otherwise, a cycle exists and `is_dag` is `false`.