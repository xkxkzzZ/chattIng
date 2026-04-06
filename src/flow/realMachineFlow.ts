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
      title: '理解任务并建立场景',
      doneLabel: '场景已建立',
      waitingText: '等待建立任务场景…',
      summary: '先把这次任务里的目标固定下来。',
      linesTemplate: [
        '目标是魔方，我先把这一轮动作围绕它收拢起来。',
        '桌面上还有别的物体，路径不能按空场景去走。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's2',
      title: '机械臂回到起始位',
      doneLabel: '机械臂已就绪',
      waitingText: '等待初始化机械臂…',
      summary: '先回到更稳的起始状态，再开始接近。',
      linesTemplate: [
        '我先把机械臂拉回可控一点的位置，后面靠近会更稳。',
        '这样不会一上来就把上一轮的姿态残留带进来。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's3',
      title: '整理手部状态',
      doneLabel: '手部已准备',
      waitingText: '等待初始化灵巧手…',
      summary: '先把手型收干净，避免接近时擦碰。',
      linesTemplate: [
        '先把手整理到统一状态，接近目标时轮廓会更干净。',
        '后面下探和抓取都会更自然一些。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's4',
      title: '建立局部工作位',
      doneLabel: '工作位已建立',
      waitingText: '等待移动到 starfruit…',
      summary: '先去杨桃附近占一个更好操作的位置。',
      linesTemplate: [
        '我不直接往魔方上落，先去旁边占一个顺手的位置。',
        '这样后面往下走和做局部调整，会更像一条干净的路径。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's5',
      title: '下到接触高度',
      doneLabel: '已到工作高度',
      waitingText: '等待 lower…',
      summary: '从接近高度切到真正能作用的位置。',
      linesTemplate: [
        '现在把高度降下来，准备进入接触区。',
        '后面的整理动作要在这个高度上才真正有效。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's6',
      title: '整理抓取入口',
      doneLabel: '路径已整理',
      waitingText: '等待 push…',
      summary: '先做一次很短的整理，把入口让出来。',
      linesTemplate: [
        '我先轻推一下，把前面的关系摆顺一点，再去收口。',
        '这种接触动作最容易发涩，我会先看它走得顺不顺。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's7',
      title: '退出接触区',
      doneLabel: '已退出接触区',
      waitingText: '等待第一次 lift…',
      summary: '先从接触里退出来，再切换到抓取。',
      linesTemplate: [
        '整理完我先抬起来，不让末端一直压在场景里。',
        '先退出，再重新对准，后面抓取会更干净。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's8',
      title: '抓取前重新收手',
      doneLabel: '抓取前状态已统一',
      waitingText: '等待第二次 inithand…',
      summary: '在真正收口前，再把手型整理一次。',
      linesTemplate: [
        '接触过之后，我再把手型收一次。',
        '这样最后抓的时候，入口会更一致。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's9',
      title: '收口抓取',
      doneLabel: '已抓住目标',
      waitingText: '等待 grasp…',
      summary: '入口已经整理出来了，现在正式抓取。',
      linesTemplate: [
        '现在条件差不多了，我直接把魔方收进来。',
        '前面那些动作，都是在给这一下让路。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's10',
      title: '抬起确认结果',
      doneLabel: '任务完成',
      waitingText: '等待最终 lift…',
      summary: '把目标带离桌面，确认已经稳定拿住。',
      linesTemplate: [
        '我把它抬起来看一下，确认不是擦到，而是真的带起来了。',
        '只要能稳稳离开桌面，这次就算完成。'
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
      stepLabel: '建立任务场景',
      statusLabel: '准备建立场景',
      actionName: 'create session',
      sceneReason: '先把目标固定下来，我接下来每一步都会围绕这个魔方走。',
      successNote: '目标已经锁定，接下来开始真正靠近。',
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
      sceneReason: '我先把机械臂放回更稳的起始状态，避免接近时带着旧姿态跑偏。',
      successNote: '机械臂状态已经稳定下来了。',
      execute: () => robotApi.initArm()
    },
    {
      stageId: 's3',
      stepLabel: '初始化灵巧手',
      statusLabel: '准备初始化灵巧手',
      actionName: 'inithand',
      sceneReason: '先把手型整理一下，后面靠近和下探都会更顺。',
      successNote: '手部已经准备好，可以往目标附近走了。',
      execute: () => robotApi.initHand()
    },
    {
      stageId: 's4',
      stepLabel: '靠近工作位',
      statusLabel: '准备移动到 starfruit',
      actionName: "move_to('starfruit')",
      sceneReason: '我先去旁边占一个工作位，不直接硬贴到魔方上。',
      successNote: '工作位到了，接下来下到接触高度。',
      execute: () => robotApi.moveTo({ name: 'starfruit' })
    },
    {
      stageId: 's5',
      stepLabel: '下降到工作高度',
      statusLabel: '准备 lower',
      actionName: 'lower',
      sceneReason: '现在把高度降下来，准备真正开始处理局部关系。',
      successNote: '当前高度已经适合做接触动作。',
      execute: () => robotApi.lower()
    },
    {
      stageId: 's6',
      stepLabel: '整理抓取入口',
      statusLabel: '准备 push',
      actionName: "push('center', 0.1)",
      sceneReason: '我先轻推一点，把抓取入口理顺，再去直接收口。',
      successNote: '入口已经整理过一遍，后面可以直接切到抓取。',
      possibleStuck: {
        enabled: true,
        hint: '这一类动作最容易被边缘或摩擦拖住。'
      },
      execute: () => robotApi.push({ dist_m: 0.1, side: 'center' })
    },
    {
      stageId: 's7',
      stepLabel: '退出接触区',
      statusLabel: '准备 lift',
      actionName: 'lift',
      sceneReason: '我先从接触里退出来，别让手一直压在物体旁边。',
      successNote: '已经退出接触区，可以重新整理抓取姿态。',
      execute: () => robotApi.lift()
    },
    {
      stageId: 's8',
      stepLabel: '重整抓取手型',
      statusLabel: '准备再次 inithand',
      actionName: 'inithand',
      sceneReason: '临到抓之前，我再把手型收一次，入口会更稳。',
      successNote: '现在可以直接收口抓取了。',
      execute: () => robotApi.initHand()
    },
    {
      stageId: 's9',
      stepLabel: '抓取魔方',
      statusLabel: '准备 grasp',
      actionName: 'grasp',
      sceneReason: '入口已经清出来了，现在就把魔方拿起来。',
      successNote: '已经抓住目标，接下来抬起确认。',
      execute: () => robotApi.grasp()
    },
    {
      stageId: 's10',
      stepLabel: '抬起验证结果',
      statusLabel: '准备最终 lift',
      actionName: 'lift',
      sceneReason: '我把它抬离桌面，确认这次抓取已经真正成立。',
      successNote: '目标已经被稳定带起，这轮任务完成。',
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