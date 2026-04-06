import { robotApi, type RobotApiResponse } from '@/api/robotApi'

export type StageState = 'waiting' | 'running' | 'done' | 'error'

export type StageItem = {
  id: string
  title: string
  doneLabel: string
  waitingText: string
  summary: string
  linesTemplate: string[]
  lines: string[]
  detailLines: string[]
  state: StageState
}

export type FlowStep = {
  stageId: string
  stepLabel: string
  statusLabel: string
  actionName: string
  sceneReason: string
  successNote: string
  possibleStuck?: {
    enabled: boolean
    hint: string
  }
  execute: () => Promise<RobotApiResponse>
}

export function createStageTemplates(): StageItem[] {
  return [
    {
      id: 's1',
      title: '锁定目标',
      doneLabel: '目标已锁定',
      waitingText: '等待建立任务场景…',
      summary: '先把这次要拿的东西定下来。',
      linesTemplate: [
        '这次目标就是魔方，我先围着它来组织后面的动作。',
        '周围还有别的东西，我不会直接硬下去。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's2',
      title: '先把机械臂放稳',
      doneLabel: '机械臂已就绪',
      waitingText: '等待初始化机械臂…',
      summary: '先回到更稳的起点。',
      linesTemplate: [
        '我先把姿态收稳一点，省得刚开始就带着偏差往前走。',
        '这样后面靠近的时候会更好控。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's3',
      title: '把手先收好',
      doneLabel: '手部已准备',
      waitingText: '等待初始化灵巧手…',
      summary: '先把手型整理干净。',
      linesTemplate: [
        '先把手收一下，别在接近的时候先蹭到旁边。',
        '后面真到要抓的时候，入口也会更顺一点。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's4',
      title: '先去旁边找工作位',
      doneLabel: '工作位已建立',
      waitingText: '等待移动到 starfruit…',
      summary: '先到一个更好操作的位置。',
      linesTemplate: [
        '我先去旁边站住，不直接压到魔方上面。',
        '从这里往下走，后面的动作会比较顺。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's5',
      title: '下到能操作的高度',
      doneLabel: '已到工作高度',
      waitingText: '等待 lower…',
      summary: '开始进入真正接触的高度。',
      linesTemplate: [
        '现在把高度降下来，准备开始处理前面的关系。',
        '再高一点就碰不到，再低一点又容易顶住。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's6',
      title: '先把入口理顺',
      doneLabel: '入口已整理',
      waitingText: '等待 push…',
      summary: '先做一次小范围整理，再抓。',
      linesTemplate: [
        '我先轻轻理一下前面这块，给抓取留个更顺的入口。',
        '这一步最容易发涩，我先看看它是不是走得开。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's7',
      title: '先退出来看看',
      doneLabel: '已退出接触区',
      waitingText: '等待第一次 lift…',
      summary: '先从接触里退出来。',
      linesTemplate: [
        '先抬起来一点，不让手一直卡在这附近。',
        '退出来以后，我再把后面的抓取动作收紧。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's8',
      title: '抓之前再收一次手',
      doneLabel: '抓取前状态已统一',
      waitingText: '等待第二次 inithand…',
      summary: '抓之前再把手型理一遍。',
      linesTemplate: [
        '刚才碰过周围一圈，我再把手收干净一点。',
        '这样最后进去的时候不容易别住。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's9',
      title: '开始收口',
      doneLabel: '已抓住目标',
      waitingText: '等待 grasp…',
      summary: '现在正式把魔方拿住。',
      linesTemplate: [
        '现在差不多了，我直接收进去。',
        '如果位置对得上，这一下就够了。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's10',
      title: '抬起来确认',
      doneLabel: '任务完成',
      waitingText: '等待最终 lift…',
      summary: '抬起来看抓取是不是已经成立。',
      linesTemplate: [
        '我把它带离桌面确认一下。',
        '只要能稳稳跟上来，这次就算拿住了。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    }
  ]
}

export function createRealMachineFlow(): FlowStep[] {
  return [
    {
      stageId: 's1',
      stepLabel: '观察任务场景',
      statusLabel: '准备建立场景',
      actionName: 'Observe scene',
      sceneReason: '先把目标定住，我后面就不再分心去找别的东西了。',
      successNote: '目标已经定下来，开始往它附近收。',
      execute: () =>
        robotApi.startSession({
          clutter_count: 4,
          target_name: 'cube'
        })
    },
    {
      stageId: 's2',
      stepLabel: '初始化机械臂',
      statusLabel: '准备初始化机械臂',
      actionName: 'initarm',
      sceneReason: '我先把机械臂放回稳一点的状态，免得一开始就跑偏。',
      successNote: '机械臂这边已经稳住了。',
      execute: () => robotApi.initArm()
    },
    {
      stageId: 's3',
      stepLabel: '初始化灵巧手',
      statusLabel: '准备初始化灵巧手',
      actionName: 'inithand',
      sceneReason: '先把手收一下，后面靠近的时候会清爽很多。',
      successNote: '手这边也准备好了。',
      execute: () => robotApi.initHand()
    },
    {
      stageId: 's4',
      stepLabel: '靠近工作位',
      statusLabel: '准备移动到 starfruit',
      actionName: "move_to('starfruit')",
      sceneReason: '我先去旁边找个顺手的位置，再往目标里收。',
      successNote: '位置站住了，接下来往下走。',
      execute: () => robotApi.moveTo({ name: 'starfruit' })
    },
    {
      stageId: 's5',
      stepLabel: '下降到工作高度',
      statusLabel: '准备 lower',
      actionName: 'lower',
      sceneReason: '现在高度差不多可以开始处理局部关系了。',
      successNote: '已经到能真正作用的位置。',
      execute: () => robotApi.lower()
    },
    {
      stageId: 's6',
      stepLabel: '整理抓取入口',
      statusLabel: '准备 push',
      actionName: "push('center', 0.1)",
      sceneReason: '我先轻推一点，把前面理顺，不然直接抓容易别住。',
      successNote: '入口顺一些了，后面可以直接收口。',
      possibleStuck: {
        enabled: true,
        hint: '这里如果不太顺，多半是边缘顶住了，或者摩擦比预想的大。'
      },
      execute: () => robotApi.push({ dist_m: 0.1, side: 'center' })
    },
    {
      stageId: 's7',
      stepLabel: '退出接触区',
      statusLabel: '准备 lift',
      actionName: 'lift',
      sceneReason: '我先退出来一点，别让手一直挤在里面。',
      successNote: '已经从接触里退出来了。',
      execute: () => robotApi.lift()
    },
    {
      stageId: 's8',
      stepLabel: '重整抓取手型',
      statusLabel: '准备再次 inithand',
      actionName: 'inithand',
      sceneReason: '抓之前我再把手收一遍，最后进去会更稳。',
      successNote: '现在可以直接抓了。',
      execute: () => robotApi.initHand()
    },
    {
      stageId: 's9',
      stepLabel: '抓取魔方',
      statusLabel: '准备 grasp',
      actionName: 'grasp',
      sceneReason: '位置和入口都差不多了，我现在把它拿起来。',
      successNote: '已经接住目标了，接下来抬起来确认。',
      execute: () => robotApi.grasp()
    },
    {
      stageId: 's10',
      stepLabel: '抬起验证结果',
      statusLabel: '准备最终 lift',
      actionName: 'lift',
      sceneReason: '我把它带起来看一下，确认这次不是擦到，是确实拿住了。',
      successNote: '已经稳定带起来了，这轮完成。',
      execute: () => robotApi.lift()
    }
  ]
}

export function cloneStage(stage: StageItem): StageItem {
  return {
    ...stage,
    lines: [],
    detailLines: [],
    state: 'waiting'
  }
}