# VLA ROS 2 Interface Contracts

## Overview

This document defines the ROS 2 interfaces (topics, services, and actions) used by the Vision-Language-Action (VLA) system for humanoid robotics. These interfaces enable communication between the VLA system components and the underlying ROS 2 infrastructure.

## Action Interfaces

### 1. NavigateToPose.action

**Purpose**: Navigate the robot to a specified pose in the environment

```
# Goal
geometry_msgs/Pose target_pose
float32 tolerance

# Result
bool success
string message

# Feedback
float32 distance_remaining
geometry_msgs/Pose current_pose
```

**Topics**:
- Goal: `/vla/navigate_to_pose/goal` (actionlib_msgs/GoalID)
- Result: `/vla/navigate_to_pose/result` (actionlib_msgs/GoalID)
- Feedback: `/vla/navigate_to_pose/feedback` (actionlib_msgs/GoalID)

### 2. ManipulateObject.action

**Purpose**: Manipulate an object in the environment (grasp, place, etc.)

```
# Goal
string object_name
string action_type  # "grasp", "place", "move"
geometry_msgs/Pose target_pose

# Result
bool success
string message
geometry_msgs/Pose final_pose

# Feedback
string status
float32 progress
```

**Topics**:
- Goal: `/vla/manipulate_object/goal`
- Result: `/vla/manipulate_object/result`
- Feedback: `/vla/manipulate_object/feedback`

### 3. ProcessVoiceCommand.action

**Purpose**: Process a voice command and execute the appropriate robotic actions

```
# Goal
string audio_file_path
string robot_id
builtin_interfaces/Time timeout

# Result
bool success
string processed_text
string intent
string[] entities
string command_id

# Feedback
string status
string current_action
float32 progress
```

**Topics**:
- Goal: `/vla/process_voice_command/goal`
- Result: `/vla/process_voice_command/result`
- Feedback: `/vla/process_voice_command/feedback`

## Service Interfaces

### 1. GetPerceptionData.srv

**Purpose**: Retrieve current perception data from the robot's sensors

```
# Request
string robot_id
string[] sensor_types  # Optional: specify which sensor types to include

# Response
bool success
string message
sensor_msgs/Image[] images
sensor_msgs/PointCloud2[] point_clouds
object_recognition_msgs/RecognizedObjectArray detected_objects
geometry_msgs/PoseStamped robot_pose
```

### 2. ValidateAction.srv

**Purpose**: Validate an action against current perception data before execution

```
# Request
string action_type
std_msgs/Float32 confidence_threshold
string robot_id

# Response
bool valid
string message
geometry_msgs/Pose[] suggested_poses
string[] alternative_actions
```

### 3. GetRobotCapabilities.srv

**Purpose**: Retrieve the capabilities of a specific robot

```
# Request
string robot_id

# Response
bool success
string message
string[] supported_actions
geometry_msgs/PoseStamped[] navigation_targets
string[] manipulable_objects
string[] speech_languages
```

## Topic Interfaces

### 1. /vla/command_status (std_msgs/String)

**Purpose**: Publish command status updates

**Message format**: JSON string with fields:
- command_id: Unique identifier for the command
- status: Current status (PENDING, PROCESSING, EXECUTING, COMPLETED, FAILED)
- timestamp: When the status was updated
- progress: Progress percentage (0-100)

### 2. /vla/perception_update (sensor_msgs/Image)

**Purpose**: Publish perception updates from the robot's cameras

**Message format**: Image with additional metadata in header:
- frame_id: Reference frame for the image
- stamp: Timestamp of capture
- sensor_type: Type of sensor (RGB, depth, thermal, etc.)

### 3. /vla/system_alert (std_msgs/String)

**Purpose**: Publish system alerts and notifications

**Message format**: JSON string with fields:
- level: Alert level (INFO, WARNING, ERROR, CRITICAL)
- code: Alert code
- message: Human-readable message
- timestamp: When the alert was generated

## Message Definitions

### VLACommand.msg

```
string command_id
string raw_input
string transcription
string intent
string[] entities
float32 confidence
builtin_interfaces/Time timestamp
string status
```

### VLAAction.msg

```
string action_id
string command_id
string type  # NAVIGATE, GRASP, PLACE, SPEAK, DETECT, WAIT
string parameters  # JSON string of action-specific parameters
float32 timeout
string status
string result  # JSON string of action result
```

### VLAPerceptionData.msg

```
builtin_interfaces/Time timestamp
string sensor_type  # CAMERA, LIDAR, RGBD, AUDIO
sensor_msgs/Image image  # If sensor_type is CAMERA
sensor_msgs/PointCloud2 point_cloud  # If sensor_type is LIDAR
string environment_map  # JSON string of 3D map
object_recognition_msgs/RecognizedObjectArray detected_objects
geometry_msgs/PoseStamped robot_pose
```

## Quality of Service (QoS) Settings

### Actions
- Goal: Reliable, transient local
- Result: Reliable, transient local
- Feedback: Best effort, volatile

### Services
- Request/Response: Reliable, volatile

### Topics
- `/vla/command_status`: Best effort, volatile, history depth: 10
- `/vla/perception_update`: Best effort, volatile, history depth: 1
- `/vla/system_alert`: Reliable, volatile, history depth: 100

## Error Handling

### Standard Error Codes
- `VLA_SUCCESS`: 0 - Operation completed successfully
- `VLA_INVALID_INPUT`: 1 - Invalid input parameters
- `VLA_PERCEPTION_ERROR`: 2 - Error in perception system
- `VLA_ACTION_FAILED`: 3 - Action execution failed
- `VLA_TIMEOUT`: 4 - Operation timed out
- `VLA_ROBOT_UNAVAILABLE`: 5 - Target robot unavailable
- `VLA_INSUFFICIENT_RESOURCES`: 6 - Insufficient system resources

### Retry Policies
- Service calls: 3 retries with 1-second intervals
- Action execution: 2 retries for each action in sequence
- Perception validation: 5 attempts with 0.5-second intervals