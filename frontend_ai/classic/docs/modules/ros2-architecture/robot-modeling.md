---
title: Chapter 3 - Humanoid Robot Modeling with URDF
description: Understanding how to read and interpret humanoid robot models using URDF
tags: [ros2, urdf, robot-modeling, humanoid, robotics, xml]
sidebar_label: Humanoid Robot Modeling with URDF
---

# Chapter 3: Humanoid Robot Modeling with URDF

## Learning Objectives

- Understand the URDF (Unified Robot Description Format) and its purpose
- Learn how to read and interpret humanoid robot models
- Recognize the kinematic structure and joint relationships in URDF
- Understand how URDF relates to robot control and simulation
- Identify different joint types and their characteristics

## Introduction to URDF (Unified Robot Description Format)

**URDF (Unified Robot Description Format)** is an XML-based format for representing robot models in ROS. It describes a robot's physical and kinematic properties, including its links (rigid bodies), joints (connections between links), and other elements like visual and collision properties.

URDF serves as the "blueprint" for robots in ROS, defining how the robot is structured and how its parts move relative to each other. For humanoid robots, URDF describes the body structure similar to humans, including head, torso, arms, and legs with appropriate joints.

### Key Components of URDF:

- **Links**: Rigid body elements that represent parts of the robot
- **Joints**: Connections between links that define how they can move relative to each other
- **Visual**: How the robot appears visually (for rendering)
- **Collision**: How the robot interacts physically (for collision detection)
- **Inertial**: Physical properties like mass and moment of inertia

## Reading and Interpreting Humanoid Robot Models

Let's examine a simplified humanoid robot model to understand how URDF represents the structure:

```xml
<?xml version="1.0"?>
<robot name="simple_humanoid">
  <!-- Base link (torso) -->
  <link name="base_link">
    <visual>
      <geometry>
        <box size="0.3 0.2 0.5"/>
      </geometry>
      <material name="blue">
        <color rgba="0 0 1 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <box size="0.3 0.2 0.5"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="10"/>
      <origin xyz="0 0 0"/>
      <inertia ixx="1.0" ixy="0.0" ixz="0.0" iyy="1.0" iyz="0.0" izz="1.0"/>
    </inertial>
  </link>

  <!-- Head -->
  <link name="head">
    <visual>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
      <material name="white">
        <color rgba="1 1 1 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <sphere radius="0.1"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="2"/>
      <origin xyz="0 0 0"/>
      <inertia ixx="0.02" ixy="0.0" ixz="0.0" iyy="0.02" iyz="0.0" izz="0.02"/>
    </inertial>
  </link>

  <!-- Neck joint connecting head to torso -->
  <joint name="neck_joint" type="revolute">
    <parent link="base_link"/>
    <child link="head"/>
    <origin xyz="0 0 0.35"/>
    <axis xyz="0 1 0"/>
    <limit lower="-0.5" upper="0.5" effort="100" velocity="1"/>
  </joint>

  <!-- Left upper arm -->
  <link name="left_upper_arm">
    <visual>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
      <material name="red">
        <color rgba="1 0 0 1"/>
      </material>
    </visual>
    <collision>
      <geometry>
        <cylinder length="0.3" radius="0.05"/>
      </geometry>
    </collision>
    <inertial>
      <mass value="1"/>
      <origin xyz="0 0 0"/>
      <inertia ixx="0.01" ixy="0.0" ixz="0.0" iyy="0.01" iyz="0.0" izz="0.01"/>
    </inertial>
  </link>

  <!-- Left shoulder joint -->
  <joint name="left_shoulder_joint" type="revolute">
    <parent link="base_link"/>
    <child link="left_upper_arm"/>
    <origin xyz="0.2 0 0.1" rpy="0 0 1.5708"/>
    <axis xyz="0 1 0"/>
    <limit lower="-1.5708" upper="1.5708" effort="50" velocity="2"/>
  </joint>
</robot>
```

### Breaking Down the URDF Structure:

1. **Robot Tag**: The root element with the robot's name
2. **Links**: Each `<link>` represents a rigid body part (torso, head, arm, etc.)
3. **Visual**: Defines how the link appears visually (shape, color, material)
4. **Collision**: Defines how the link interacts physically
5. **Inertial**: Defines physical properties like mass and inertia
6. **Joints**: Each `<joint>` connects two links and defines their movement relationship

## Kinematic Structure and Joint Relationships

The kinematic structure in URDF defines how robot parts are connected and how they can move relative to each other. This creates a kinematic tree or chain:

### Kinematic Chain Example:

```
base_link (torso)
├── neck_joint → head
├── left_shoulder_joint → left_upper_arm
│   └── left_elbow_joint → left_lower_arm
│       └── left_wrist_joint → left_hand
├── right_shoulder_joint → right_upper_arm
│   ...
├── left_hip_joint → left_thigh
│   └── left_knee_joint → left_shin
│       └── left_ankle_joint → left_foot
└── ...
```

### Understanding Joint Types:

1. **Revolute Joints**: Rotate around a single axis (like human joints)
   - Example: Elbow, knee, shoulder
   - Range of motion is limited

2. **Prismatic Joints**: Move linearly along an axis
   - Example: Linear actuators
   - Position is limited

3. **Fixed Joints**: No movement between links
   - Example: Permanent attachments
   - Used to connect rigid parts

4. **Continuous Joints**: Rotate continuously around an axis
   - Example: Rotating wheels
   - No position limits

## Different Joint Types in Detail

### Revolute Joints

Revolute joints allow rotation around a single axis, similar to human joints like elbows and knees:

```xml
<joint name="elbow_joint" type="revolute">
  <parent link="upper_arm"/>
  <child link="lower_arm"/>
  <origin xyz="0 -0.3 0" rpy="0 0 0"/>
  <axis xyz="0 1 0"/>  <!-- Rotation around Y-axis -->
  <limit lower="-2.0" upper="0.5" effort="30" velocity="3"/>
</joint>
```

- **limit lower/upper**: Minimum and maximum rotation angles (in radians)
- **effort**: Maximum torque the joint can apply
- **velocity**: Maximum speed of rotation

### Prismatic Joints

Prismatic joints allow linear movement along an axis:

```xml
<joint name="linear_joint" type="prismatic">
  <parent link="base"/>
  <child link="slider"/>
  <origin xyz="0 0 0.1"/>
  <axis xyz="0 0 1"/>  <!-- Movement along Z-axis -->
  <limit lower="0" upper="0.5" effort="100" velocity="1"/>
</joint>
```

### Fixed Joints

Fixed joints connect two links with no relative movement:

```xml
<joint name="fixed_joint" type="fixed">
  <parent link="base"/>
  <child link="sensor_mount"/>
  <origin xyz="0.1 0 0.05"/>
</joint>
```

## How URDF Relates to Robot Control

URDF plays a crucial role in robot control by:

### 1. Forward Kinematics

URDF provides the geometric relationships needed to calculate where each part of the robot is in space based on joint angles:

```python
# Example using ROS 2 and tf2 for forward kinematics
import rclpy
from rclpy.node import Node
from tf2_ros import TransformListener
import tf2_geometry_msgs
import geometry_msgs.msg

class KinematicsNode(Node):
    def __init__(self):
        super().__init__('kinematics_node')
        self.tf_buffer = tf2_ros.Buffer()
        self.tf_listener = TransformListener(self.tf_buffer, self)

    def get_end_effector_position(self, target_frame, source_frame='base_link'):
        """Get the position of a target frame relative to source frame"""
        try:
            transform = self.tf_buffer.lookup_transform(
                source_frame,
                target_frame,
                rclpy.time.Time()
            )
            return transform.transform.translation
        except Exception as e:
            self.get_logger().error(f'Could not get transform: {str(e)}')
            return None
```

### 2. Inverse Kinematics

URDF provides the structure needed to calculate joint angles required to achieve a desired end-effector position:

```python
# Simplified inverse kinematics example
class InverseKinematics:
    def __init__(self, upper_arm_length, lower_arm_length):
        self.upper_arm_length = upper_arm_length
        self.lower_arm_length = lower_arm_length

    def calculate_arm_angles(self, target_x, target_y):
        """Calculate shoulder and elbow angles for target position"""
        # Distance from shoulder to target
        distance = (target_x**2 + target_y**2)**0.5

        # Check if target is reachable
        if distance > (self.upper_arm_length + self.lower_arm_length):
            return None  # Target not reachable

        # Calculate elbow angle using law of cosines
        elbow_angle = math.pi - math.acos(
            (self.upper_arm_length**2 + self.lower_arm_length**2 - distance**2) /
            (2 * self.upper_arm_length * self.lower_arm_length)
        )

        # Calculate shoulder angle
        shoulder_angle = math.atan2(target_y, target_x) - math.asin(
            self.lower_arm_length * math.sin(elbow_angle) / distance
        )

        return shoulder_angle, elbow_angle
```

### 3. Robot State Publishing

URDF is used with robot state publishers to broadcast joint positions to the rest of the ROS system:

```python
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import JointState
from std_msgs.msg import Header

class JointStatePublisher(Node):
    def __init__(self):
        super().__init__('joint_state_publisher')
        self.publisher = self.create_publisher(JointState, 'joint_states', 10)
        self.timer = self.create_timer(0.1, self.publish_joint_states)

        # Initialize joint names and positions
        self.joint_names = ['joint1', 'joint2', 'joint3']
        self.joint_positions = [0.0, 0.0, 0.0]

    def publish_joint_states(self):
        msg = JointState()
        msg.name = self.joint_names
        msg.position = self.joint_positions
        msg.header.stamp = self.get_clock().now().to_msg()
        msg.header.frame_id = 'base_link'

        self.publisher.publish(msg)
```

## Reading a URDF File

When reading a URDF file, look for these key elements:

### 1. Root Link
- The base link from which the kinematic tree starts
- Usually the main body or torso for humanoid robots

### 2. Link Definitions
- Each `<link>` element defines a rigid body part
- Contains visual, collision, and inertial properties
- Names should be descriptive and consistent

### 3. Joint Definitions
- Each `<joint>` connects two links
- Defines the type of movement allowed
- Includes limits and physical properties

### 4. Material Definitions
- Colors and visual properties for rendering
- Helps visualize the robot in simulation

## Example: Complete Humanoid URDF Fragment

Here's a more complete example showing the relationship between different parts of a humanoid robot:

```xml
<!-- Spine/Neck Chain -->
<joint name="torso_to_neck" type="revolute">
  <parent link="torso"/>
  <child link="neck"/>
  <origin xyz="0 0 0.5"/>
  <axis xyz="0 1 0"/>
  <limit lower="-0.5" upper="0.5" effort="50" velocity="2"/>
</joint>

<!-- Head -->
<link name="head">
  <visual>
    <geometry>
      <sphere radius="0.1"/>
    </geometry>
  </visual>
  <collision>
    <geometry>
      <sphere radius="0.1"/>
    </geometry>
  </collision>
</link>

<!-- Left Arm Chain -->
<joint name="torso_to_left_shoulder" type="revolute">
  <parent link="torso"/>
  <child link="left_upper_arm"/>
  <origin xyz="0.2 0 0.3" rpy="0 0 1.5708"/>
  <axis xyz="0 1 0"/>
  <limit lower="-1.5708" upper="1.5708" effort="50" velocity="2"/>
</joint>

<joint name="left_shoulder_to_elbow" type="revolute">
  <parent link="left_upper_arm"/>
  <child link="left_lower_arm"/>
  <origin xyz="0 -0.3 0"/>
  <axis xyz="0 0 1"/>
  <limit lower="-1.5708" upper="1.5708" effort="30" velocity="3"/>
</joint>
```

## Summary

In this chapter, you've learned about humanoid robot modeling with URDF:
- **URDF** is an XML format that describes robot structure and properties
- **Links** represent rigid body parts of the robot
- **Joints** define how links connect and move relative to each other
- **Kinematic structure** forms chains that determine how the robot moves
- **Joint types** include revolute, prismatic, and fixed joints with different movement capabilities

Understanding URDF is essential for working with humanoid robots in ROS 2, as it defines the robot's structure and enables kinematic calculations needed for control and simulation.

## Exercises/Questions

1. What are the three main components that make up a link in URDF?
2. What's the difference between revolute and prismatic joints?
3. How does URDF enable forward kinematics calculations?
4. Why is the root link important in a URDF kinematic tree?