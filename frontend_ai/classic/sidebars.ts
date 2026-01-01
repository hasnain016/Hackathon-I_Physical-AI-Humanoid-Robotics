import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Main book sidebar with modules overview
  bookSidebar: [
    'intro',
    'modules',
    {
      type: 'category',
      label: 'Module 1',
      items: [
        {
          type: 'category',
          label: 'ROS 2 Architecture',
          items: [
            'modules/ros2-architecture/core-concepts',
            'modules/ros2-architecture/python-integration',
            'modules/ros2-architecture/robot-modeling',
            'modules/ros2-architecture/summary',
            'modules/ros2-architecture/cross-references',
            'modules/ros2-architecture/glossary',
            'modules/ros2-architecture/resources',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 2',
      items: [
        {
          type: 'category',
          label: 'Digital Twin for Humanoid Robotics',
          items: [
            'modules/digital-twin/fundamentals',
            'modules/digital-twin/gazebo-simulation',
            'modules/digital-twin/unity-visualization',
            'modules/digital-twin/sensor-simulation',
            'modules/digital-twin/ros2-integration',
            'modules/digital-twin/references',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 3',
      items: [
        {
          type: 'category',
          label: 'Vision-Language-Action (VLA) for Humanoid Robotics',
          items: [
            'modules/vla-robotics/index',
            'modules/vla-robotics/fundamentals',
            'modules/vla-robotics/voice-to-action',
            'modules/vla-robotics/cognitive-planning',
            'modules/vla-robotics/quick-reference',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Module 4',
      items: [
        {
          type: 'category',
          label: 'The AI-Robot Brain (NVIDIA Isaac™)',
          items: [
            'modules/isaac-robot-brain/index',
            'modules/isaac-robot-brain/isaac-sim-fundamentals',
            'modules/isaac-robot-brain/isaac-ros-acceleration',
            'modules/isaac-robot-brain/nav2-path-planning',
            'modules/isaac-robot-brain/unified-robot-brain',
            'modules/isaac-robot-brain/quick-reference',
          ],
        },
      ],
    },
  ],

  // ROS 2 Architecture sidebar
  ros2ArchitectureSidebar: [
    {
      type: 'category',
      label: 'ROS 2 Architecture',
      items: [
        'modules/ros2-architecture/core-concepts',
        'modules/ros2-architecture/python-integration',
        'modules/ros2-architecture/robot-modeling',
        'modules/ros2-architecture/summary',
        'modules/ros2-architecture/cross-references',
        'modules/ros2-architecture/glossary',
        'modules/ros2-architecture/resources',
      ],
    },
  ],

  // Digital Twin sidebar
  digitalTwinSidebar: [
    {
      type: 'category',
      label: 'Digital Twin for Humanoid Robotics',
      items: [
        'modules/digital-twin/fundamentals',
        'modules/digital-twin/gazebo-simulation',
        'modules/digital-twin/unity-visualization',
        'modules/digital-twin/sensor-simulation',
        'modules/digital-twin/ros2-integration',
        'modules/digital-twin/references',
      ],
    },
  ],

  // But you can create a sidebar manually
  /*
  tutorialSidebar: [
    'intro',
    'hello',
    {
      type: 'category',
      label: 'Tutorial',
      items: ['tutorial-basics/create-a-document'],
    },
  ],
   */
};

export default sidebars;
