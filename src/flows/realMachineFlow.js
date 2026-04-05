// src/flows/realMachineFlow.js

import { robotApi, createActionCall } from '../api/robotActions'

export function createRealMachineFlow() {
  return [
    {
      id: 'session-start',
      title: 'Create Session',
      assistantText: '先创建本次测试会话，参数为 clutter_count=4, target_name=cube。',
      action: createActionCall({
        title: "create session (4, 'cube')",
        path: '/session/start',
        payload: {
          clutter_count: 4,
          target_name: 'cube'
        },
        executor: () =>
          robotApi.startSession({
            clutter_count: 4,
            target_name: 'cube'
          })
      })
    },
    {
      id: 'init-arm',
      title: 'Init Arm',
      assistantText: '初始化机械臂。',
      action: createActionCall({
        title: 'initarm()',
        path: '/actions/initarm',
        payload: null,
        executor: () => robotApi.initarm()
      })
    },
    {
      id: 'init-hand-1',
      title: 'Init Hand',
      assistantText: '初始化灵巧手。',
      action: createActionCall({
        title: 'inithand()',
        path: '/actions/inithand',
        payload: null,
        executor: () => robotApi.inithand()
      })
    },
    {
      id: 'move-to-cup',
      title: 'Move To Cup',
      assistantText: '移动到 cup。',
      action: createActionCall({
        title: "moveto('cup')",
        path: '/actions/move_to',
        payload: {
          name: 'cup'
        },
        executor: () => robotApi.moveTo('cup')
      })
    },
    {
      id: 'lower',
      title: 'Lower',
      assistantText: '机械臂下降。',
      action: createActionCall({
        title: 'lower()',
        path: '/actions/lower',
        payload: null,
        executor: () => robotApi.lower()
      })
    },
    {
      id: 'push-center-01',
      title: 'Push',
      assistantText: '执行 push，参数 dist_m=0.1, side=center。',
      action: createActionCall({
        title: "push('center', 0.1)",
        path: '/actions/push',
        payload: {
          side: 'center',
          dist_m: 0.1
        },
        executor: () => robotApi.push('center', 0.1)
      })
    },
    {
      id: 'lift-1',
      title: 'Lift',
      assistantText: '推完后抬升。',
      action: createActionCall({
        title: 'lift()',
        path: '/actions/lift',
        payload: null,
        executor: () => robotApi.lift()
      })
    },
    {
      id: 'init-hand-2',
      title: 'Init Hand Again',
      assistantText: '再次初始化灵巧手。',
      action: createActionCall({
        title: 'inithand()',
        path: '/actions/inithand',
        payload: null,
        executor: () => robotApi.inithand()
      })
    },
    {
      id: 'grasp',
      title: 'Grasp',
      assistantText: '执行抓取。',
      action: createActionCall({
        title: 'grasp()',
        path: '/actions/grasp',
        payload: null,
        executor: () => robotApi.grasp()
      })
    },
    {
      id: 'lift-2',
      title: 'Lift Again',
      assistantText: '抓取后再次抬升。',
      action: createActionCall({
        title: 'lift()',
        path: '/actions/lift',
        payload: null,
        executor: () => robotApi.lift()
      })
    }
  ]
}