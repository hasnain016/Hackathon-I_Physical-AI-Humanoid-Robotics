# Isaac ROS 2 Interface Contracts

## Overview

This document defines the ROS 2 interfaces (topics, services, and actions) used by the NVIDIA Isaac system for humanoid robotics. These interfaces enable communication between Isaac Sim, Isaac ROS perception pipelines, and Nav2 navigation systems.

## Action Interfaces

### 1. IsaacSimEnvironment.action

**Purpose**: Create and manage Isaac Sim environments for humanoid robot training

```
# Goal
string scene_file
geometry_msgs/Pose[] robot_spawn_points
builtin_interfaces/Time simulation_duration
bool enable_synthetic_data_generation

# Result
bool success
string message
string environment_id
string session_id
int64 synthetic_data_count

# Feedback
string status
float32 progress
builtin_interfaces/Time elapsed_time
```

**Topics**:
- Goal: `/isaac/simulate_environment/goal`
- Result: `/isaac/simulate_environment/result`
- Feedback: `/isaac/simulate_environment/feedback`

### 2. IsaacPerceptionPipeline.action

**Purpose**: Process sensor data through Isaac ROS acceleration pipelines

```
# Goal
sensor_msgs/Image[] camera_data
sensor_msgs/PointCloud2[] lidar_data
sensor_msgs/Imu[] imu_data
string pipeline_type  # "vslam", "object_detection", "semantic_segmentation"
builtin_interfaces/Time timeout

# Result
bool success
string message
object_recognition_msgs/RecognizedObjectArray objects
geometry_msgs/PoseStamped pose_estimate
geometry_msgs/PointStamped[] feature_points
float32 processing_time

# Feedback
string status
float32 progress
string current_processing_stage
```

**Topics**:
- Goal: `/isaac/process_perception/goal`
- Result: `/isaac/process_perception/result`
- Feedback: `/isaac/process_perception/feedback`

### 3. IsaacNav2PathPlan.action

**Purpose**: Plan navigation paths for bipedal humanoid robots using Nav2

```
# Goal
geometry_msgs/PoseStamped start_pose
geometry_msgs/PoseStamped goal_pose
string map_id
string robot_type  # "bipedal", "wheeled", "aerial"
builtin_interfaces/Time timeout

# Result
bool success
string message
nav_msgs/Path global_path
nav_msgs/Path footstep_plan  # For bipedal robots
float32 estimated_duration

# Feedback
string status
float32 progress
geometry_msgs/PoseStamped current_waypoint
```

**Topics**:
- Goal: `/isaac/plan_navigation/goal`
- Result: `/isaac/plan_navigation/result`
- Feedback: `/isaac/plan_navigation/feedback`

## Service Interfaces

### 1. GenerateSyntheticData.srv

**Purpose**: Generate synthetic sensor data using Isaac Sim

```
# Request
string environment_id
string sensor_type  # "camera", "lidar", "imu", "depth"
int32 count  # Number of data samples to generate
geometry_msgs/Pose[] viewpoints  # Camera positions for data generation

# Response
bool success
string message
string output_directory
int32 generated_count
sensor_msgs/Image[] images  # If sensor_type is camera
sensor_msgs/PointCloud2[] point_clouds  # If sensor_type is lidar
```

### 2. ConfigureIsaacPipeline.srv

**Purpose**: Configure Isaac ROS perception pipelines

```
# Request
string pipeline_id
string pipeline_type  # "vslam", "object_detection", etc.
string acceleration_engine  # "CUDA", "TensorRT"
string[] input_topics
string[] output_topics
builtin_interfaces/Time timeout

# Response
bool success
string message
string configured_pipeline_id
float32 initialization_time
```

### 3. GetRobotCapabilities.srv

**Purpose**: Retrieve the capabilities of a humanoid robot for Isaac system integration

```
# Request
string robot_id

# Response
bool success
string message
string[] supported_sensors
string[] supported_perception_tasks
string[] supported_navigation_modes
geometry_msgs/PoseStamped[] navigation_targets
string[] locomotion_types  # "bipedal", "wheeled", etc.
```

## Topic Interfaces

### 1. /isaac/brain_status (isaac_msgs/UnifiedBrainStatus)

**Purpose**: Publish unified robot brain status updates

**Message format**:
- brain_id: Unique identifier for the unified brain instance
- status: Current status (IDLE, PERCEIVING, PLANNING, ACTING, ERROR)
- active_modules: List of currently active modules
- last_decision: Description of the last decision made by the brain
- safety_status: Current safety status (SAFE, WARNING, DANGER)
- timestamp: When the status was updated

### 2. /isaac/simulation_data (isaac_msgs/SimulationData)

**Purpose**: Publish simulation data from Isaac Sim environments

**Message format**: IsaacSimData with fields:
- environment_id: ID of the simulation environment
- timestamp: When the data was captured
- sensor_type: Type of sensor data (CAMERA, LIDAR, etc.)
- data: Simulation-generated sensor data
- synthetic_data: Generated synthetic sensor data

### 3. /isaac/perception_result (isaac_msgs/PerceptionResult)

**Purpose**: Publish perception results from Isaac ROS pipelines

**Message format**: IsaacPerceptionResult with fields:
- pipeline_id: ID of the processing pipeline
- timestamp: When the processing was completed
- object_detections: Array of detected objects
- pose_estimate: Estimated robot pose
- feature_points: Extracted feature points
- processing_latency: Time taken for processing

## Message Definitions

### IsaacSimEnvironment.msg

```
string environment_id
string name
geometry_msgs/Pose[] spawn_points
builtin_interfaces/Time start_time
builtin_interfaces/Time end_time
bool is_active
```

### IsaacPerceptionResult.msg

```
string pipeline_id
builtin_interfaces/Time timestamp
object_recognition_msgs/RecognizedObjectArray objects
geometry_msgs/PoseStamped pose_estimate
geometry_msgs/PointStamped[] feature_points
float32 processing_time
string status
```

### IsaacNav2Plan.msg

```
string plan_id
geometry_msgs/PoseStamped[] path
geometry_msgs/PoseStamped[] footstep_plan  # For bipedal robots
builtin_interfaces/Time estimated_duration
string status
```

### UnifiedRobotBrainStatus.msg

```
string brain_id
string status  # IDLE, PERCEIVING, PLANNING, ACTING, ERROR
string[] active_modules
string last_decision
string safety_status  # SAFE, WARNING, DANGER
builtin_interfaces/Time timestamp
```

## Quality of Service (QoS) Settings

### Actions
- Goal: Reliable, transient local
- Result: Reliable, transient local
- Feedback: Best effort, volatile

### Services
- Request/Response: Reliable, volatile

### Topics
- `/isaac/brain_status`: Best effort, volatile, history depth: 10
- `/isaac/simulation_data`: Best effort, volatile, history depth: 1
- `/isaac/perception_result`: Best effort, volatile, history depth: 50

## Error Handling

### Standard Error Codes
- `ISAAC_SUCCESS`: 0 - Operation completed successfully
- `ISAAC_INVALID_INPUT`: 1 - Invalid input parameters
- `ISAAC_SIMULATION_ERROR`: 2 - Error in simulation system
- `ISAAC_PERCEPTION_ERROR`: 3 - Error in perception processing
- `ISAAC_NAVIGATION_ERROR`: 4 - Error in navigation planning
- `ISAAC_TIMEOUT`: 5 - Operation timed out
- `ISAAC_ROBOT_UNAVAILABLE`: 6 - Target robot unavailable
- `ISAAC_INSUFFICIENT_RESOURCES`: 7 - Insufficient system resources

### Retry Policies
- Service calls: 3 retries with 1-second intervals
- Action execution: 2 retries for each action in sequence
- Perception processing: 5 attempts with 0.5-second intervals