// src/services/robotFlow.ts
import type { DebugRecord } from './robotApi'

export type FlowActionName =
  | 'create_session'
  | 'initarm'
  | 'inithand'
  | 'moveto_cup'
  | 'lower'
  | 'push_center'
  | 'lift_after_push'
  | 'inithand_again'
  | 'grasp'
  | 'lift_final'

export interface FlowStep {
  id: FlowActionName
  title: string
  thought: string
  observation?: string
  plan?: string
  toolLabel: string
  method: 'GET' | 'POST'
  url: string
  requestBody?: unknown
  stageId: 'observe' | 'analyze' | 'plan' | 'execute'
}

export const ROBOT_SCRIPT: FlowStep[] = [
  {
    id: 'create_session',
    title: 'Create session',
    thought: '先建立本轮任务会话，确认目标是 cube，杂物数量按 4 初始化。',
    observation: '当前还没有有效任务上下文，需要先绑定本次操作对象。',
    plan: '创建 session，后续所有动作都在本 session 下执行。',
    toolLabel: 'create session (4, cube)',
    method: 'POST',
    url: '/session/start',
    requestBody: { clutter_count: 4, target_name: 'cube' },
    stageId: 'observe',
  },
  {
    id: 'initarm',
    title: 'Init arm',
    thought: '先初始化机械臂，保证后续移动动作有统一起始状态。',
    observation: '执行前需要确认机械臂处于可控状态。',
    plan: '调用 initarm，等待动作结束。',
    toolLabel: 'initarm',
    method: 'POST',
    url: '/actions/initarm',
    stageId: 'execute',
  },
  {
    id: 'inithand',
    title: 'Init hand',
    thought: '夹爪先回到标准初始状态，便于后续接近障碍物。',
    observation: '当前需要一个可预测的手部开合姿态。',
    plan: '调用 inithand。',
    toolLabel: 'inithand',
    method: 'POST',
    url: '/actions/inithand',
    stageId: 'execute',
  },
  {
    id: 'moveto_cup',
    title: 'Move to cup',
    thought: '先观察桌面情况，遮挡物判断为 cup，需要先靠近 cup 才能清障。',
    observation: '目标抓取路径被 cup 挡住，直接抓 cube 风险较高。',
    plan: '先移动到 cup，准备下压与推开。',
    toolLabel: 'moveto(cup)',
    method: 'POST',
    url: '/actions/move_to',
    requestBody: { name: 'cup' },
    stageId: 'analyze',
  },
  {
    id: 'lower',
    title: 'Lower',
    thought: '到达 cup 附近后需要下降到操作高度。',
    observation: '当前末端高度不适合直接推障。',
    plan: '调用 lower，让末端进入可接触位置。',
    toolLabel: 'lower',
    method: 'POST',
    url: '/actions/lower',
    stageId: 'plan',
  },
  {
    id: 'push_center',
    title: 'Push obstacle',
    thought: '遮挡物已确认是 cup，采用 center 方向推 0.1m，先打开通路。',
    observation: '如果不先清障，后续 grasp 可能碰撞。',
    plan: '执行 push(0.1, center)，完成后重新判断抓取窗口。',
    toolLabel: 'push(0.1 center)',
    method: 'POST',
    url: '/actions/push',
    requestBody: { dist_m: 0.1, side: 'center' },
    stageId: 'plan',
  },
  {
    id: 'lift_after_push',
    title: 'Lift after push',
    thought: '推障完成后先抬起，回到安全高度，避免拖带碰撞。',
    observation: '当前路径已初步打开，但仍需切回抓取准备。',
    plan: '先 lift。',
    toolLabel: 'lift',
    method: 'POST',
    url: '/actions/lift',
    stageId: 'execute',
  },
  {
    id: 'inithand_again',
    title: 'Re-init hand',
    thought: '推障后重新初始化夹爪，避免抓取姿态残留。',
    observation: '当前即将进入抓取阶段，需要手部状态一致。',
    plan: '再次调用 inithand。',
    toolLabel: 'inithand',
    method: 'POST',
    url: '/actions/inithand',
    stageId: 'execute',
  },
  {
    id: 'grasp',
    title: 'Grasp target',
    thought: '通路已打开，进入抓取阶段。',
    observation: '可以开始执行对目标物的闭合抓取。',
    plan: '直接调用 grasp，等待动作返回。',
    toolLabel: 'grasp',
    method: 'POST',
    url: '/actions/grasp',
    stageId: 'execute',
  },
  {
    id: 'lift_final',
    title: 'Final lift',
    thought: '抓取后需要抬升确认是否抓稳。',
    observation: '如果 lift 成功且无异常，可视为本轮执行闭环完成。',
    plan: '最后执行 lift。',
    toolLabel: 'lift',
    method: 'POST',
    url: '/actions/lift',
    stageId: 'execute',
  },
]

export function buildDebugQueue(): DebugRecord[] {
  return ROBOT_SCRIPT.map((step, index) => ({
    id: `${step.id}-${index}`,
    label: step.toolLabel,
    method: step.method,
    url: step.url,
    requestBody: step.requestBody,
    status: 'pending',
  }))
}

export function mockThinkingStream(step: FlowStep): string[] {
  return [
    `【观察】${step.observation || '正在检查当前状态。'}`,
    `【思考】${step.thought}`,
    `【规划】${step.plan || '准备调用工具。'}`,
    `【执行】等待人工确认后调用 ${step.toolLabel}。`,
  ]
}