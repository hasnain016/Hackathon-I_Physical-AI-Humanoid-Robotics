# Data Model: The AI-Robot Brain (NVIDIA Isaac™)

## Overview

This document defines the key data structures and entities for the NVIDIA Isaac system for humanoid robotics. The Isaac system integrates simulation, perception acceleration, and navigation to create a unified robot "brain" for humanoid robots.

## Core Entities

### 1. IsaacSimEnvironment
**Description**: A photorealistic simulation environment that enables training and testing of humanoid robots with synthetic data generation capabilities

**Fields**:
- `id` (string): Unique identifier for the simulation environment
- `name` (string): Name of the environment
- `description` (string): Description of the environment's purpose and contents
- `scene_graph` (object): 3D representation of the environment
- `physics_properties` (object): Physics simulation parameters (gravity, friction, etc.)
- `lighting_config` (object): Lighting conditions and parameters
- `sensor_configurations` (array): List of sensor configurations available in the environment
- `robot_spawn_points` (array): Predefined locations where robots can be placed
- `synthetic_data_settings` (object): Parameters for synthetic data generation
- `timestamp` (datetime): When the environment was created or last modified

**Relationships**:
- One-to-many with SyntheticDataGenerator (one environment can generate multiple data sets)
- One-to-many with IsaacSimSession (one environment can be used in multiple simulation sessions)

### 2. IsaacROSPipeline
**Description**: An optimized perception pipeline that accelerates VSLAM and other perception algorithms for humanoid robots

**Fields**:
- `id` (string): Unique identifier for the pipeline
- `name` (string): Name of the pipeline configuration
- `pipeline_type` (enum): Type of pipeline (VSLAM, ObjectDetection, SemanticSegmentation, etc.)
- `acceleration_engine` (string): Name of the acceleration engine (CUDA, TensorRT, etc.)
- `input_topics` (array): ROS 2 topics that serve as input to the pipeline
- `output_topics` (array): ROS 2 topics that receive the pipeline output
- `processing_parameters` (object): Configuration parameters for the processing pipeline
- `performance_metrics` (object): Metrics for pipeline performance (FPS, latency, etc.)
- `robot_config` (object): Robot-specific configuration for the pipeline
- `timestamp` (datetime): When the pipeline was created or last modified

**Relationships**:
- Many-to-one with IsaacSimEnvironment (multiple pipelines can be tested in one environment)
- One-to-many with PerceptionData (one pipeline processes multiple perception data streams)

### 3. Nav2PathPlanner
**Description**: A navigation system specifically configured for bipedal humanoid robot locomotion and path planning

**Fields**:
- `id` (string): Unique identifier for the path planner
- `name` (string): Name of the path planner configuration
- `robot_type` (string): Type of robot the planner is configured for (bipedal, wheeled, etc.)
- `planner_type` (enum): Type of path planning algorithm (A*, Dijkstra, RRT, etc.)
- `map_reference` (string): Reference to the environment map used for planning
- `local_planner_config` (object): Configuration for local path planning
- `global_planner_config` (object): Configuration for global path planning
- `footstep_planning_config` (object): Configuration for bipedal footstep planning
- `obstacle_avoidance_config` (object): Configuration for obstacle avoidance
- `safety_parameters` (object): Safety-related parameters for navigation
- `timestamp` (datetime): When the planner was created or last modified

**Relationships**:
- Many-to-one with IsaacSimEnvironment (multiple planners can be tested in one environment)
- One-to-many with NavigationPath (one planner can generate multiple navigation paths)

### 4. UnifiedRobotBrain
**Description**: An integrated system that combines perception, simulation, and navigation for cohesive robot intelligence

**Fields**:
- `id` (string): Unique identifier for the unified brain instance
- `name` (string): Name of the brain configuration
- `perception_module` (object): Reference to the perception system configuration
- `simulation_module` (object): Reference to the simulation system configuration
- `navigation_module` (object): Reference to the navigation system configuration
- `integration_config` (object): Configuration for how modules integrate
- `decision_logic` (object): Logic for coordinating between modules
- `state_machine` (object): State machine for the unified system
- `communication_protocols` (array): Protocols for inter-module communication
- `safety_checks` (array): Safety checks implemented across modules
- `timestamp` (datetime): When the brain configuration was created or last modified

**Relationships**:
- One-to-many with IsaacSimEnvironment (one brain can work with multiple environments)
- One-to-many with IsaacROSPipeline (one brain can coordinate multiple pipelines)
- One-to-many with Nav2PathPlanner (one brain can coordinate multiple planners)

### 5. SyntheticDataGenerator
**Description**: A component that creates realistic sensor data for robot training using Isaac Sim

**Fields**:
- `id` (string): Unique identifier for the generator
- `name` (string): Name of the generator configuration
- `environment_id` (string): Reference to the simulation environment
- `sensor_types` (array): Types of sensors for which data is generated (camera, lidar, IMU, etc.)
- `data_format` (string): Format of the generated data
- `generation_parameters` (object): Parameters for data generation (noise, resolution, etc.)
- `output_directory` (string): Directory where generated data is stored
- `labeling_config` (object): Configuration for data labeling
- `validation_metrics` (object): Metrics for validating synthetic data quality
- `timestamp` (datetime): When the generator was created or last modified

**Relationships**:
- Many-to-one with IsaacSimEnvironment (multiple generators can use one environment)
- One-to-many with SyntheticDataset (one generator can create multiple datasets)

### 6. PerceptionData
**Description**: Processed sensor data from Isaac ROS acceleration pipelines

**Fields**:
- `id` (string): Unique identifier for the perception data
- `pipeline_id` (string): Reference to the processing pipeline
- `sensor_type` (enum): Type of sensor data (CAMERA, LIDAR, RGBD, IMU, etc.)
- `timestamp` (datetime): When the data was captured/processed
- `raw_data` (object): Raw sensor data before processing
- `processed_data` (object): Data after Isaac ROS acceleration
- `confidence_scores` (object): Confidence scores for various detections
- `object_detections` (array): Objects detected in the data
- `feature_points` (array): Feature points extracted from the data
- `pose_estimate` (object): Robot pose estimated from the data
- `processing_latency` (float): Time taken for processing

**Relationships**:
- Many-to-one with IsaacROSPipeline (multiple data items processed by one pipeline)

## State Transitions

### IsaacSimSession States:
```
INITIALIZING → LOADING_SCENE → RUNNING → [PAUSED | STOPPED | ERROR]
```

### IsaacROSPipeline States:
```
IDLE → PROCESSING → [COMPLETED | FAILED | STOPPED]
```

### Nav2PathPlanner States:
```
IDLE → COMPUTING_PATH → FOLLOWING_PATH → [REACHED_GOAL | CANCELLED | FAILED]
```

### UnifiedRobotBrain States:
```
IDLE → PERCEIVING → PLANNING → ACTING → [COMPLETED | FAILED | STOPPED]
```

## Validation Rules

1. **IsaacSimEnvironment**:
   - `name` must be unique within the system
   - `physics_properties` must contain valid physics parameters
   - `sensor_configurations` must match supported sensor types

2. **IsaacROSPipeline**:
   - `pipeline_type` must be one of the supported types
   - `input_topics` and `output_topics` must be valid ROS 2 topic names
   - `performance_metrics` must be positive values

3. **Nav2PathPlanner**:
   - `robot_type` must match the configured robot
   - `map_reference` must point to a valid environment map
   - `footstep_planning_config` is required for bipedal robots

4. **UnifiedRobotBrain**:
   - All module references must exist
   - `integration_config` must define valid communication protocols
   - `safety_checks` must be non-empty for humanoid robots

5. **SyntheticDataGenerator**:
   - `environment_id` must reference an existing environment
   - `generation_parameters` must be valid for the specified sensor types
   - `output_directory` must be writable

6. **PerceptionData**:
   - `timestamp` must be current or past
   - `sensor_type` must be one of the defined enum values
   - `processing_latency` must be positive

## Relationships Summary

```
IsaacSimEnvironment (1) → (0..n) SyntheticDataGenerator (1) → (0..n) SyntheticDataset
IsaacSimEnvironment (1) → (0..n) IsaacROSPipeline (1) → (0..n) PerceptionData
IsaacSimEnvironment (1) → (0..n) Nav2PathPlanner
UnifiedRobotBrain (1) → (0..n) IsaacSimEnvironment, IsaacROSPipeline, Nav2PathPlanner
```

## Schema Evolution

This schema is designed to be extensible:
- New pipeline types can be added to the IsaacROSPipeline `pipeline_type` enum
- Additional sensor types can be added to the PerceptionData `sensor_type` enum
- New robot types can be added to the Nav2PathPlanner `robot_type` field
- Additional safety checks can be added to the UnifiedRobotBrain `safety_checks` array
- New acceleration engines can be added to the IsaacROSPipeline `acceleration_engine` field