---
title: Chapter 1 - Core ROS 2 Architecture
description: Understanding the fundamental concepts of ROS 2 architecture as a robotic nervous system
tags: [ros2, architecture, nodes, topics, services, robotics]
sidebar_label: Core ROS 2 Architecture
---

# Chapter 1: Core ROS 2 Architecture

## Learning Objectives

- Understand what ROS 2 is and why it's called a "robotic nervous system"
- Explain the role of nodes as computational processes in ROS 2
- Describe how topics enable publish/subscribe communication
- Understand how services work for request/reply communication
- Recognize how these elements work together in a distributed system

## Introduction to ROS 2 Architecture

ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software. It's not an operating system but rather a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a heterogeneous cluster of computers.

The architecture of ROS 2 is designed to function much like a biological nervous system, where different components work together to process information and control behavior. Just as your nervous system has neurons that communicate through synapses, ROS 2 has nodes that communicate through topics and services.

## Understanding Nodes as Computational Processes

In ROS 2, a **node** is a process that performs computation. Nodes are the fundamental building blocks of a ROS 2 distributed system. Each node can perform a specific task and communicate with other nodes to accomplish complex behaviors.

Think of nodes as individual brain cells (neurons) that perform specific functions. Just as neurons process and transmit information in your brain, ROS 2 nodes process data and communicate with other nodes.

### Key Characteristics of Nodes:

- **Independence**: Nodes run as independent processes
- **Communication**: Nodes can publish to topics, subscribe to topics, provide services, or use services
- **Specialization**: Each node typically performs a specific function (sensor reading, motor control, planning, etc.)
- **Distributed**: Nodes can run on the same machine or across multiple machines

### Example Node Structure:

```python
import rclpy
from rclpy.node import Node

class MinimalNode(Node):
    def __init__(self):
        super().__init__('minimal_node')
        self.get_logger().info('Minimal node created')

def main(args=None):
    rclpy.init(args=args)
    node = MinimalNode()
    rclpy.spin(node)
    node.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Topics for Publish/Subscribe Communication

**Topics** are named buses over which nodes exchange messages using a publish/subscribe pattern. This is the primary method for nodes to communicate in ROS 2. It's an asynchronous communication method where publishers send messages without knowing who will receive them, and subscribers receive messages without knowing who sent them.

This is similar to how neurons in your nervous system communicate through chemical and electrical signals. A neuron releases neurotransmitters (publishes) into a synapse without knowing which specific neuron will receive them, and other neurons receive these signals (subscribes) without knowing which neuron sent them.

### Key Characteristics of Topics:

- **One-to-many**: One publisher can have many subscribers
- **Asynchronous**: Publishers and subscribers don't need to run simultaneously
- **Typed**: Each topic has a specific message type
- **Anonymous**: Publishers and subscribers are unaware of each other

### Example Publisher:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # seconds
        self.timer = self.create_timer(timer_period, self.timer_callback)

    def timer_callback(self):
        msg = String()
        msg.data = 'Hello World'
        self.publisher_.publish(msg)
        self.get_logger().info('Publishing: "%s"' % msg.data)

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Example Subscriber:

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalSubscriber(Node):
    def __init__(self):
        super().__init__('minimal_subscriber')
        self.subscription = self.create_subscription(
            String,
            'topic',
            self.listener_callback,
            10)
        self.subscription  # prevent unused variable warning

    def listener_callback(self, msg):
        self.get_logger().info('I heard: "%s"' % msg.data)

def main(args=None):
    rclpy.init(args=args)
    minimal_subscriber = MinimalSubscriber()
    rclpy.spin(minimal_subscriber)
    minimal_subscriber.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## Services for Request/Reply Communication

**Services** provide a request/reply communication pattern between nodes. This is a synchronous communication method where a client sends a request and waits for a response from a server. Unlike topics, services establish a direct connection between client and server.

This is similar to how your brain might send a specific request to your muscles (like "lift your arm") and wait for confirmation that the action was performed.

### Key Characteristics of Services:

- **Synchronous**: Client waits for response from server
- **Request-Response**: Client sends request, server sends response
- **One-to-one**: One client communicates directly with one server
- **Bidirectional**: Both request and response messages have defined types

### Example Service Definition (add.srv):

```
int64 a
int64 b
---
int64 sum
```

### Example Service Server:

```python
from example_interfaces.srv import AddTwoInts
import rclpy
from rclpy.node import Node

class MinimalService(Node):
    def __init__(self):
        super().__init__('minimal_service')
        self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

    def add_two_ints_callback(self, request, response):
        response.sum = request.a + request.b
        self.get_logger().info('Incoming request\na: %d b: %d' % (request.a, request.b))
        return response

def main(args=None):
    rclpy.init(args=args)
    minimal_service = MinimalService()
    rclpy.spin(minimal_service)
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### Example Service Client:

```python
import sys
from example_interfaces.srv import AddTwoInts
import rclpy
from rclpy.node import Node

class MinimalClient(Node):
    def __init__(self):
        super().__init__('minimal_client')
        self.cli = self.create_client(AddTwoInts, 'add_two_ints')
        while not self.cli.wait_for_service(timeout_sec=1.0):
            self.get_logger().info('service not available, waiting again...')
        self.req = AddTwoInts.Request()

    def send_request(self, a, b):
        self.req.a = a
        self.req.b = b
        future = self.cli.call_async(self.req)
        rclpy.spin_until_future_complete(self, future)
        return future.result()

def main():
    rclpy.init()
    minimal_client = MinimalClient()
    response = minimal_client.send_request(int(sys.argv[1]), int(sys.argv[2]))
    minimal_client.get_logger().info(
        'Result of add_two_ints: %d' % response.sum)
    minimal_client.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

## How These Elements Work Together in a Distributed System

The ROS 2 architecture creates a distributed system where nodes, topics, and services work together to form a robotic nervous system:

1. **Sensor Nodes**: Publish sensor data (camera images, LIDAR scans, IMU readings) to topics
2. **Processing Nodes**: Subscribe to sensor data, process it, and publish results to new topics
3. **Control Nodes**: Subscribe to processed data and send commands via topics or services
4. **Service Nodes**: Provide specific functionality on request (path planning, calibration, etc.)

This distributed architecture allows for:
- **Modularity**: Each component can be developed and tested independently
- **Scalability**: New nodes can be added without modifying existing ones
- **Flexibility**: Components can run on different machines or in different processes
- **Robustness**: Failure of one node doesn't necessarily stop the entire system

## Summary

In this chapter, you've learned about the core components of ROS 2 architecture:
- **Nodes**: Independent processes that perform computation
- **Topics**: Named buses for publish/subscribe communication
- **Services**: Request/reply communication patterns

These elements work together to form a distributed system that functions like a robotic nervous system, enabling complex robot behaviors through modular, interconnected components.

## Exercises/Questions

1. What is the main difference between topics and services in ROS 2?
2. Why is the publish/subscribe pattern useful for robot communication?
3. Can a single node both publish to topics and provide services? Explain.
4. How does the distributed nature of ROS 2 nodes contribute to system robustness?