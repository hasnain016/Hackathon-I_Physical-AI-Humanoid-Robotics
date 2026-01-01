---
title: Glossary of ROS 2 Terms and Concepts
description: Definitions of key ROS 2 terms and concepts for humanoid robotics
tags: [ros2, glossary, terms, concepts, robotics]
sidebar_label: Glossary
---

# Glossary of ROS 2 Terms and Concepts

## A

**Action**: A communication pattern in ROS 2 that provides goal, feedback, and result mechanisms for long-running tasks.

## C

**Client**: A node that sends requests to a service and waits for a response.

## D

**Distributed System**: A system where components located on different networked computers communicate and coordinate their actions by passing messages.

## J

**Joint**: In URDF, a connection between two links that defines how they can move relative to each other. Types include revolute, prismatic, and fixed.

## L

**Link**: In URDF, a rigid body element that represents a part of the robot.

## N

**Node**: An independent process that performs computation in ROS 2. Nodes can publish to topics, subscribe to topics, provide services, or use services.

## P

**Publisher**: A node that sends messages to a topic.

**Publish/Subscribe**: An asynchronous communication pattern where publishers send messages without knowing who will receive them, and subscribers receive messages without knowing who sent them.

## R

**Request/Reply**: A synchronous communication pattern where a client sends a request and waits for a response from a server.

**Revolute Joint**: A joint type in URDF that allows rotation around a single axis, similar to a human elbow or knee.

**rclpy**: The Python client library for ROS 2 that enables Python programs to interact with the ROS 2 system.

## S

**Service**: A request/reply communication pattern between nodes in ROS 2.

**Server**: A node that receives requests from clients and sends responses.

**Static Transform**: A transform that does not change over time, often used for fixed relationships between coordinate frames.

## T

**Topic**: A named bus over which nodes exchange messages using a publish/subscribe pattern.

## U

**URDF (Unified Robot Description Format)**: An XML-based format for representing robot models including links, joints, and kinematic chains.

## V

**Visualization**: The process of displaying robot models, sensor data, or other information in a graphical format for human understanding.

## X

**XML (eXtensible Markup Language)**: A markup language that defines rules for encoding documents in a format that is both human-readable and machine-readable, used by URDF.

## Z

**Zeroconf**: Zero-configuration networking that enables automatic discovery of devices and services on a network without manual configuration.