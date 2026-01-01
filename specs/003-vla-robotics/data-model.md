# Data Model: Vision-Language-Action (VLA) for Humanoid Robotics

## Overview

This document defines the key data structures and entities for the Vision-Language-Action (VLA) system for humanoid robotics. The VLA system integrates visual perception, natural language understanding, and robotic action execution to enable humanoid robots to understand and execute spoken commands.

## Core Entities

### 1. VLACommand
**Description**: Represents a high-level command received from natural language input

**Fields**:
- `id` (string): Unique identifier for the command
- `raw_input` (string): Original spoken or text command
- `transcription` (string): Transcribed text from speech input
- `intent` (string): Parsed intent from the command (e.g., "navigate_to_location", "manipulate_object")
- `entities` (array): Extracted entities from the command (objects, locations, people)
- `confidence` (float): Confidence score of intent recognition (0.0-1.0)
- `timestamp` (datetime): When the command was received
- `status` (enum): Current status (PENDING, PROCESSING, EXECUTING, COMPLETED, FAILED)

**Relationships**:
- One-to-many with VLAActionSequence (one command may generate multiple action sequences)

### 2. VLAActionSequence
**Description**: A sequence of actions generated from a high-level command

**Fields**:
- `id` (string): Unique identifier for the action sequence
- `command_id` (string): Reference to the originating command
- `actions` (array): Ordered list of VLAAction objects
- `priority` (int): Execution priority (1-10)
- `estimated_duration` (float): Estimated time to complete (in seconds)
- `status` (enum): Current status (PLANNED, IN_PROGRESS, COMPLETED, FAILED)
- `dependencies` (array): Other action sequences this sequence depends on

**Relationships**:
- Many-to-one with VLACommand (many action sequences may come from one command)
- One-to-many with VLAAction (one sequence contains multiple actions)

### 3. VLAAction
**Description**: An individual robotic action within an action sequence

**Fields**:
- `id` (string): Unique identifier for the action
- `action_sequence_id` (string): Reference to the parent action sequence
- `type` (enum): Action type (NAVIGATE, GRASP, PLACE, SPEAK, DETECT, WAIT)
- `parameters` (object): Action-specific parameters (e.g., target coordinates, object name)
- `timeout` (float): Maximum time allowed for action completion (in seconds)
- `status` (enum): Current status (PENDING, EXECUTING, COMPLETED, FAILED, CANCELLED)
- `result` (object): Result data from action execution (optional)

**Relationships**:
- Many-to-one with VLAActionSequence (many actions belong to one sequence)

### 4. VLAPerceptionData
**Description**: Data captured by the robot's sensors and perception systems

**Fields**:
- `id` (string): Unique identifier for the perception data
- `timestamp` (datetime): When the data was captured
- `sensor_type` (enum): Type of sensor data (CAMERA, LIDAR, RGBD, AUDIO)
- `data` (object): Sensor-specific data (image, point cloud, audio, etc.)
- `environment_map` (object): 3D map of the environment (optional)
- `detected_objects` (array): Objects detected in the environment
- `robot_pose` (object): Robot's current position and orientation

**Relationships**:
- Many-to-one with VLAAction (actions may reference perception data)

### 5. VLAMemoryEntry
**Description**: Memory entry for storing learned information and context

**Fields**:
- `id` (string): Unique identifier for the memory entry
- `type` (enum): Memory type (EPISODIC, SEMANTIC, PROCEDURAL, WORKING)
- `content` (string): The stored information
- `context` (object): Contextual information (time, location, participants)
- `relevance_score` (float): How relevant this memory is (0.0-1.0)
- `timestamp` (datetime): When the memory was created
- `expiry_time` (datetime): When this memory should be considered stale

## State Transitions

### VLACommand States:
```
PENDING → PROCESSING → EXECUTING → [COMPLETED | FAILED]
```

### VLAActionSequence States:
```
PLANNED → IN_PROGRESS → [COMPLETED | FAILED]
```

### VLAAction States:
```
PENDING → EXECUTING → [COMPLETED | FAILED | CANCELLED]
```

## Validation Rules

1. **VLACommand**:
   - `raw_input` must not be empty
   - `confidence` must be between 0.0 and 1.0
   - `status` must be one of the defined enum values

2. **VLAActionSequence**:
   - `actions` array must not be empty
   - `priority` must be between 1 and 10
   - `estimated_duration` must be positive

3. **VLAAction**:
   - `type` must be one of the defined enum values
   - `timeout` must be positive
   - `parameters` must be valid for the action type

4. **VLAPerceptionData**:
   - `timestamp` must be current or past
   - `sensor_type` must be one of the defined enum values

## Relationships Summary

```
VLACommand (1) → (0..n) VLAActionSequence (1) → (0..n) VLAAction
VLAAction (0..n) ← (0..n) VLAPerceptionData
VLACommand (0..n) → (0..n) VLAMemoryEntry
```

## Schema Evolution

This schema is designed to be extensible:
- New action types can be added to the VLAAction `type` enum
- Additional parameters can be added to the `parameters` object in VLAAction
- New memory types can be added to the VLAMemoryEntry `type` enum
- New sensor types can be added to the VLAPerceptionData `sensor_type` enum