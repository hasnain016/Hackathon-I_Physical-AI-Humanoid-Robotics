---
title: Chapter 2 - Python Integration with rclpy
description: Understanding how to bridge Python-based AI agents to ROS 2 controllers using rclpy
tags: [ros2, python, rclpy, ai, robotics, integration]
sidebar_label: Python Integration with rclpy
---

# Chapter 2: Python Integration with rclpy

## Learning Objectives

- Understand the rclpy Python client library and its role in ROS 2
- Learn how to create Python nodes that participate in ROS 2 communication
- Understand how to connect AI agents to robot controllers
- Implement practical examples of message passing between Python and ROS 2
- Recognize how Python-based AI can control robot behavior

## Introduction to the rclpy Python Client Library

**rclpy** is the Python client library for ROS 2. It provides Python bindings for the ROS 2 middleware, allowing Python programs to interact with the ROS 2 system. This library is essential for connecting Python-based AI agents to ROS 2-based robot controllers, as Python is the dominant language for AI and machine learning applications.

The rclpy library serves as a bridge between the Python ecosystem (rich in AI/ML tools) and the ROS 2 ecosystem (rich in robotics tools), enabling the combination of advanced AI algorithms with sophisticated robot control systems.

### Key Features of rclpy:

- **Node Creation**: Create and manage ROS 2 nodes from Python
- **Topic Communication**: Publish and subscribe to topics
- **Service Communication**: Provide and use services
- **Action Communication**: Work with action-based communication patterns
- **Parameter Management**: Handle node parameters
- **Lifecycle Management**: Manage node lifecycle states

## Creating Python Nodes with rclpy

Creating a Python node using rclpy involves inheriting from the `rclpy.node.Node` class and implementing the required functionality. Here's the basic structure:

```python
import rclpy
from rclpy.node import Node

class MyPythonNode(Node):
    def __init__(self):
        super().__init__('node_name')
        # Initialize node components here
        self.get_logger().info('Node initialized')

def main(args=None):
    rclpy.init(args=args)
    node = MyPythonNode()

    try:
        rclpy.spin(node)
    except KeyboardInterrupt:
        pass
    finally:
        node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Advanced Node Example with Publishers and Subscribers:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
from sensor_msgs.msg import LaserScan
import numpy as np

class AIAgentNode(Node):
    def __init__(self):
        super().__init__('ai_agent_node')

        # Create publisher for AI decisions
        self.decision_publisher = self.create_publisher(String, 'ai_decisions', 10)

        # Create subscriber for sensor data
        self.sensor_subscriber = self.create_subscription(
            LaserScan,
            'laser_scan',
            self.sensor_callback,
            10
        )

        # Timer for AI processing
        self.timer = self.create_timer(0.1, self.ai_processing_callback)

        self.get_logger().info('AI Agent Node initialized')

    def sensor_callback(self, msg):
        """Process incoming sensor data"""
        # Convert laser scan to numpy array for AI processing
        ranges = np.array(msg.ranges)
        # Filter out invalid measurements
        valid_ranges = ranges[np.isfinite(ranges)]

        if len(valid_ranges) > 0:
            min_distance = np.min(valid_ranges)
            self.get_logger().info(f'Minimum obstacle distance: {min_distance:.2f}m')

    def ai_processing_callback(self):
        """Main AI processing loop"""
        # This is where AI logic would go
        # For example: path planning, obstacle avoidance, etc.
        decision = self.make_decision()

        # Publish decision
        msg = String()
        msg.data = decision
        self.decision_publisher.publish(msg)
        self.get_logger().info(f'AI Decision: {decision}')

    def make_decision(self):
        """Placeholder for AI decision making logic"""
        # In a real implementation, this would contain
        # machine learning models, planning algorithms, etc.
        import random
        decisions = ['move_forward', 'turn_left', 'turn_right', 'stop']
        return random.choice(decisions)

def main(args=None):
    rclpy.init(args=args)
    ai_agent_node = AIAgentNode()

    try:
        rclpy.spin(ai_agent_node)
    except KeyboardInterrupt:
        print('Shutting down AI Agent Node')
    finally:
        ai_agent_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Connecting AI Agents to Robot Controllers

Connecting Python-based AI agents to ROS 2 robot controllers involves several key concepts:

### 1. Data Flow Architecture

The typical data flow from AI agent to robot controller follows this pattern:
- **Sensors** → **ROS 2 Topics** → **AI Node** → **Decisions** → **ROS 2 Topics** → **Robot Controllers**

### 2. Message Passing Patterns

```python
import rclpy
from rclpy.node import Node
from geometry_msgs.msg import Twist
from sensor_msgs.msg import Image
from cv_bridge import CvBridge
import cv2
import numpy as np

class VisionAIAgent(Node):
    def __init__(self):
        super().__init__('vision_ai_agent')

        # Bridge for converting between ROS and OpenCV images
        self.bridge = CvBridge()

        # Subscribe to camera feed
        self.image_subscriber = self.create_subscription(
            Image,
            'camera/image_raw',
            self.image_callback,
            10
        )

        # Publish velocity commands to robot
        self.cmd_vel_publisher = self.create_publisher(Twist, 'cmd_vel', 10)

        self.get_logger().info('Vision AI Agent initialized')

    def image_callback(self, msg):
        """Process incoming camera image with AI"""
        try:
            # Convert ROS image to OpenCV format
            cv_image = self.bridge.imgmsg_to_cv2(msg, desired_encoding='bgr8')

            # Apply AI processing (e.g., object detection, navigation)
            processed_result = self.ai_process_image(cv_image)

            # Convert AI decision to robot command
            cmd_vel = self.decision_to_command(processed_result)

            # Publish command to robot
            self.cmd_vel_publisher.publish(cmd_vel)

        except Exception as e:
            self.get_logger().error(f'Error processing image: {str(e)}')

    def ai_process_image(self, cv_image):
        """Placeholder for AI image processing"""
        # In a real implementation, this would use:
        # - Deep learning models for object detection
        # - Computer vision algorithms for navigation
        # - Machine learning for decision making

        # Simple example: detect if there's an obstacle in front
        height, width = cv_image.shape[:2]
        center_region = cv_image[height//3:2*height//3, width//3:2*width//3]

        # Convert to grayscale and detect edges (simplified obstacle detection)
        gray = cv2.cvtColor(center_region, cv2.COLOR_BGR2GRAY)
        edges = cv2.Canny(gray, 50, 150)

        # Calculate density of edges (potential obstacles)
        edge_density = np.sum(edges > 0) / edges.size

        return {'obstacle_density': edge_density, 'image_shape': cv_image.shape}

    def decision_to_command(self, ai_result):
        """Convert AI result to robot velocity command"""
        cmd_vel = Twist()

        if ai_result['obstacle_density'] > 0.1:  # Threshold for obstacle detection
            # Obstacle detected, turn away
            cmd_vel.linear.x = 0.0  # Stop forward motion
            cmd_vel.angular.z = 0.5  # Turn right
        else:
            # Clear path, move forward
            cmd_vel.linear.x = 0.3  # Move forward
            cmd_vel.angular.z = 0.0  # No turning

        return cmd_vel

def main(args=None):
    rclpy.init(args=args)
    vision_ai_agent = VisionAIAgent()

    try:
        rclpy.spin(vision_ai_agent)
    except KeyboardInterrupt:
        print('Shutting down Vision AI Agent')
    finally:
        vision_ai_agent.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Practical Examples of Message Passing

### Example 1: Simple AI Decision Node

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String, Float32
from geometry_msgs.msg import Twist

class SimpleAIDecisionNode(Node):
    def __init__(self):
        super().__init__('simple_ai_decision')

        # Publishers
        self.decision_pub = self.create_publisher(String, 'ai_decision', 10)
        self.speed_pub = self.create_publisher(Float32, 'ai_speed_recommendation', 10)

        # Subscribers
        self.sensor_sub = self.create_subscription(
            Float32, 'sensor_input', self.sensor_callback, 10)

        # Timer for AI processing
        self.timer = self.create_timer(0.5, self.ai_decision_callback)

        self.latest_sensor_value = 0.0
        self.get_logger().info('Simple AI Decision Node started')

    def sensor_callback(self, msg):
        """Update latest sensor value"""
        self.latest_sensor_value = msg.data

    def ai_decision_callback(self):
        """Make AI decision based on sensor input"""
        sensor_value = self.latest_sensor_value

        # Simple AI logic
        if sensor_value > 10.0:
            decision = "STOP"
            speed = 0.0
        elif sensor_value > 5.0:
            decision = "SLOW_DOWN"
            speed = 0.2
        else:
            decision = "CONTINUE"
            speed = 0.5

        # Publish decision
        decision_msg = String()
        decision_msg.data = decision
        self.decision_pub.publish(decision_msg)

        # Publish speed recommendation
        speed_msg = Float32()
        speed_msg.data = speed
        self.speed_pub.publish(speed_msg)

        self.get_logger().info(f'AI Decision: {decision}, Speed: {speed}')

def main(args=None):
    rclpy.init(args=args)
    ai_node = SimpleAIDecisionNode()

    try:
        rclpy.spin(ai_node)
    except KeyboardInterrupt:
        print('Shutting down AI Decision Node')
    finally:
        ai_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Example 2: AI Controller Node

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String
from geometry_msgs.msg import Twist
import math

class AIControllerNode(Node):
    def __init__(self):
        super().__init__('ai_controller')

        # Publisher for robot commands
        self.cmd_publisher = self.create_publisher(Twist, 'cmd_vel', 10)

        # Subscriber for AI decisions
        self.decision_subscriber = self.create_subscription(
            String, 'ai_decision', self.decision_callback, 10)

        self.get_logger().info('AI Controller Node started')

    def decision_callback(self, msg):
        """Process AI decision and generate robot commands"""
        decision = msg.data.upper()
        cmd_vel = Twist()

        if decision == "STOP":
            cmd_vel.linear.x = 0.0
            cmd_vel.angular.z = 0.0
        elif decision == "MOVE_FORWARD":
            cmd_vel.linear.x = 0.3
            cmd_vel.angular.z = 0.0
        elif decision == "TURN_LEFT":
            cmd_vel.linear.x = 0.1
            cmd_vel.angular.z = 0.5
        elif decision == "TURN_RIGHT":
            cmd_vel.linear.x = 0.1
            cmd_vel.angular.z = -0.5
        elif decision == "SEARCH":
            cmd_vel.linear.x = 0.0
            cmd_vel.angular.z = 0.3  # Rotate in place
        else:
            # Default: stop
            cmd_vel.linear.x = 0.0
            cmd_vel.angular.z = 0.0

        self.cmd_publisher.publish(cmd_vel)
        self.get_logger().info(f'Executing decision: {decision}')

def main(args=None):
    rclpy.init(args=args)
    controller_node = AIControllerNode()

    try:
        rclpy.spin(controller_node)
    except KeyboardInterrupt:
        print('Shutting down AI Controller')
    finally:
        controller_node.destroy_node()
        rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## How Python AI Connects to Robot Control

The connection between Python AI agents and robot controllers in ROS 2 follows a clear pattern:

1. **Sensor Data Acquisition**: Robot sensors publish data to ROS 2 topics
2. **AI Processing**: Python AI nodes subscribe to sensor data and apply AI algorithms
3. **Decision Making**: AI nodes process data and make decisions
4. **Command Generation**: AI decisions are converted to robot commands
5. **Robot Execution**: Commands are published to robot controllers via ROS 2 topics

This architecture allows for:
- **Modularity**: AI and control components can be developed separately
- **Flexibility**: Different AI approaches can be swapped without changing robot controllers
- **Scalability**: Multiple AI agents can contribute to robot behavior
- **Safety**: Commands can be filtered and validated before reaching the robot

## Summary

In this chapter, you've learned how to bridge Python-based AI agents to ROS 2 robot controllers:
- **rclpy** provides Python bindings for ROS 2 communication
- Python nodes can publish and subscribe to ROS 2 topics
- AI agents process sensor data and generate robot commands
- The architecture enables modular, flexible robot control

The combination of Python's rich AI/ML ecosystem with ROS 2's robotics capabilities creates powerful possibilities for intelligent robot systems.

## Exercises/Questions

1. What is the role of rclpy in connecting Python AI agents to ROS 2?
2. Describe the data flow from sensors to robot controllers through an AI agent.
3. Why is the publish/subscribe pattern important for AI-robot integration?
4. How could you extend the simple AI example to include machine learning models?