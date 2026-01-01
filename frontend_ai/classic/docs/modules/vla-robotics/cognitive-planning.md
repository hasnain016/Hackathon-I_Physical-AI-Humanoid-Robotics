---
sidebar_position: 3
title: "LLM-Based Cognitive Planning"
---

# LLM-Based Cognitive Planning (Natural Language → ROS 2 Action Graphs)

## Overview

LLM-based cognitive planning is the intelligence layer of Vision-Language-Action (VLA) systems that bridges high-level language understanding with low-level robotic actions. This component translates natural language commands into structured ROS 2 action graphs that can be executed by humanoid robots.

## Cognitive Planning Architecture

The cognitive planning system consists of several key components:

### 1. Language Understanding Module
- **Function**: Interprets high-level natural language commands
- **Technology**: Large Language Models (LLMs)
- **Output**: Parsed intent and entities from user commands

### 2. Task Decomposition Engine
- **Function**: Breaks complex commands into executable subtasks
- **Technology**: Planning algorithms and LLMs
- **Output**: Sequential or parallel action sequences

### 3. Action Graph Generator
- **Function**: Creates structured action graphs for ROS 2 execution
- **Technology**: Graph construction algorithms
- **Output**: ROS 2 action server compatible graphs

### 4. Dependency Manager
- **Function**: Handles dependencies between actions and subtasks
- **Technology**: Dependency resolution algorithms
- **Output**: Validated action execution order

## Natural Language to Action Graph Process

### Step 1: Command Parsing
The system receives a natural language command like "Go to the kitchen and bring me a cup":

```python
def parse_command(text_command, llm_model):
    # Extract intent and entities using LLM
    intent = extract_intent(text_command, llm_model)
    entities = extract_entities(text_command, llm_model)
    return intent, entities
```

### Step 2: Task Decomposition
The command is decomposed into a sequence of actions:

```python
def decompose_task(intent, entities):
    if intent == "fetch_object":
        return [
            {"type": "NAVIGATE", "parameters": {"target_location": entities["location"]}},
            {"type": "DETECT", "parameters": {"target_object": entities["object"]}},
            {"type": "GRASP", "parameters": {"object": entities["object"]}},
            {"type": "NAVIGATE", "parameters": {"target_location": entities["return_location"]}},
            {"type": "PLACE", "parameters": {"placement_type": "on_surface"}}
        ]
```

### Step 3: Action Graph Generation
The action sequence is converted to a ROS 2 action graph:

```python
def generate_action_graph(action_sequence):
    graph = ROS2ActionGraph()
    for action in action_sequence:
        ros2_action = convert_to_ros2_action(action)
        graph.add_action(ros2_action)
    return graph
```

## ROS 2 Action Integration

### Action Interfaces
The cognitive planning system integrates with several ROS 2 action interfaces:

#### NavigateToPose.action
Purpose: Navigate the robot to a specified pose in the environment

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

#### ManipulateObject.action
Purpose: Manipulate an object in the environment (grasp, place, etc.)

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

#### ProcessVoiceCommand.action
Purpose: Process a voice command and execute the appropriate robotic actions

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

## Complex Task Handling

### Multi-Step Commands with Dependencies
For complex commands like "Set the table for dinner":
1. Detect table location
2. Fetch plates from kitchen (requires navigation and manipulation)
3. Place plates on table
4. Fetch utensils from drawer (requires navigation and manipulation)
5. Place utensils next to plates

The cognitive planner creates a dependency graph ensuring:
- Navigation actions complete before manipulation
- Object detection happens before manipulation
- Actions with spatial dependencies are sequenced correctly

### Conditional Planning
The system handles conditional scenarios:
- If object not found → search strategy
- If path blocked → alternative navigation
- If action fails → recovery procedure

## Safety and Validation

### Action Validation
Before execution, each action is validated against:
- Robot capabilities (GetRobotCapabilities.srv)
- Environmental constraints
- Safety protocols
- Current robot state

### Perception Integration
The cognitive planner integrates with perception systems:
- Validate object availability before manipulation
- Confirm location accessibility before navigation
- Monitor execution progress with real-time perception

## Implementation Example

Here's a complete example of cognitive planning:

```python
class VLACognitivePlanner:
    def __init__(self, llm_model, ros2_interface, perception_system):
        self.llm_model = llm_model
        self.ros2_interface = ros2_interface
        self.perception_system = perception_system

    def plan_and_execute(self, natural_language_command, robot_id):
        # Step 1: Parse the command
        intent, entities = self.parse_command(natural_language_command)

        # Step 2: Decompose into actions
        action_sequence = self.decompose_task(intent, entities)

        # Step 3: Validate against perception data
        validated_sequence = self.validate_with_perception(
            action_sequence,
            self.perception_system.get_perception_data()
        )

        # Step 4: Generate ROS 2 action graph
        action_graph = self.generate_action_graph(validated_sequence)

        # Step 5: Execute through ROS 2 interface
        execution_result = self.ros2_interface.execute_action_graph(
            action_graph,
            robot_id
        )

        return execution_result

# Usage example
planner = VLACognitivePlanner(llm_model, ros2_interface, perception_system)
result = planner.plan_and_execute("Go to the kitchen and bring me a red cup", "robot_01")
```

## Capstone: Autonomous Humanoid Executing Spoken Tasks

### Scenario: Dinner Preparation Assistant
The cognitive planning system enables an autonomous humanoid to execute complex spoken tasks:

**Command**: "Please set the dining table for four people with plates, forks, and knives."

**Planning Process**:
1. **Intent Recognition**: "set_table_for_multiple" with entities `count: 4, items: [plates, forks, knives], location: "dining table"`
2. **Task Decomposition**:
   - Navigate to dining table
   - Detect table surface
   - Calculate placement positions for 4 settings
   - Fetch plates from kitchen
   - Place plates at calculated positions
   - Fetch forks from kitchen
   - Place forks to the left of plates
   - Fetch knives from kitchen
   - Place knives to the right of plates
3. **Action Graph Generation**: Create ROS 2 action graph with dependencies
4. **Execution**: Execute through ROS 2 action servers with real-time perception feedback

### Validation and Error Handling
- If plates are not in expected location → search procedure
- If robot cannot reach placement position → repositioning
- If action fails → recovery and retry logic
- If safety constraint violated → emergency stop

## Best Practices

1. **Modularity**: Design components to be modular and testable independently.
2. **Safety**: Implement safety checks before executing any physical actions.
3. **Context Awareness**: Maintain context between interactions to support multi-turn conversations.
4. **Recovery**: Plan for common failure scenarios with appropriate recovery procedures.
5. **Scalability**: Design action graphs that can handle increasing complexity.

## References

For more information about ROS 2 action servers and cognitive planning:
- [ROS 2 Action Server Documentation](https://docs.ros.org/en/rolling/Tutorials/Beginner-Client-Libraries/Using-Actions-In-Python.html)
- [Cognitive Robotics Planning](https://www.cs.cmu.edu/~cga/dynopt/rl.pdf)
- [Large Language Models for Robotics](https://arxiv.org/abs/2304.07243)