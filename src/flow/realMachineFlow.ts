import { robotApi, type RobotApiResponse } from '@/api/robotApi'

export type StageState = 'waiting' | 'running' | 'done'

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
  execute: () => Promise<RobotApiResponse>
}

export function createStageTemplates(): StageItem[] {
  return [
    {
      id: 's1',
      title: 'Create session',
      doneLabel: '会话已创建',
      waitingText: '等待创建真机会话…',
      summary: '建立当前场景会话，目标物为 cube，杂乱物数量为 4。',
      linesTemplate: [
        '先把场景基线建立起来，后续动作都依赖这次 session 的对象上下文。',
        '目标物明确为 cube，但当前执行目标并不是直接抓 cube，而是先围绕 starfruit 建立工作位和接触关系。',
        'clutter_count=4 说明环境不是空桌面，后续动作要默认存在邻近干扰物。',
        '会话建立后，后端返回的状态可以作为后续阶段的参考锚点。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's2',
      title: 'Init arm',
      doneLabel: '机械臂已初始化',
      waitingText: '等待初始化机械臂…',
      summary: '初始化机械臂，使末端从可预期姿态开始进入任务。',
      linesTemplate: [
        '在真机场景里，先统一机械臂基态比直接运动更稳妥，这样后面的位姿偏差更容易收敛。',
        '这一步不是单纯“回零”，而是把后续 move_to 和 lower 的参考系重新拉回到受控区间。',
        '如果上一轮任务刚结束，initarm 还能消掉一部分残余姿态和路径历史影响。',
        '完成后再让手部进入统一状态，能减少接近阶段的耦合不确定性。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's3',
      title: 'Init hand',
      doneLabel: '灵巧手已初始化',
      waitingText: '等待初始化灵巧手…',
      summary: '初始化灵巧手，统一手部开合与预备姿态。',
      linesTemplate: [
        '这里先处理 hand，是为了把末端执行器状态从“未知上一帧”拉回到可解释状态。',
        '即便当前动作序列里还没进入 grasp，这一步也有意义，因为 move_to 和 lower 同样受末端形态影响。',
        '手部归一后，视觉和动作意图会更一致，不容易出现接近时的轮廓外扩问题。',
        '这一步结束后，再进入目标附近工作位会更像一次真正可复现的流程。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's4',
      title: 'Move to starfruit',
      doneLabel: '已到达 starfruit',
      waitingText: '等待移动到 starfruit…',
      summary: '移动到 starfruit 附近工作位，为接触动作预留合理空间。',
      linesTemplate: [
        '这里 move_to 的目标是 starfruit，不是 cube，本质上是在先占一个适合后续操作的参照位。',
        '如果环境里存在 4 个干扰物，那么直接贴近目标物通常不是最优策略，先走到 starfruit 附近能让路径更自然。',
        '这一步更像“接近场景中的操作支点”，而不是最终对目标物完成定位。',
        '移动到位后再 lower，可以把垂向动作和横向动作拆开，过程也更稳定。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's5',
      title: 'Lower',
      doneLabel: '已下探',
      waitingText: '等待 lower…',
      summary: '降低末端高度，进入推送前的接触准备位。',
      linesTemplate: [
        'lower 的意义是把末端从“观察高度”带到“作用高度”。',
        '这一步如果做得太早，会增加横向移动时的碰撞机会；放在 move_to 之后更合理。',
        '下探完成后，后续 push 的作用线会更明确，不会出现高位空推或者接触不足。',
        '从动作组织上看，这一步是把场景理解切换成“准备发生物理交互”。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's6',
      title: 'Push center 0.1m',
      doneLabel: '已推送',
      waitingText: '等待 push…',
      summary: '沿 center 方向执行 0.1m 推送，调整目标关系。',
      linesTemplate: [
        '这里不是盲推，center 方向意味着当前选择沿中线施加动作，尽量减少左右偏载。',
        '0.1m 的距离不算大，更像一次受控调整，而不是大范围重排。',
        '如果 starfruit 与目标区域之间存在微小错位，这一步可以把几何关系整理得更适合后续抓取。',
        '推送阶段的重点不是结束动作本身，而是为 lift 之后的抓取过渡创造更干净的状态。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's7',
      title: 'Lift',
      doneLabel: '已抬升',
      waitingText: '等待第一次 lift…',
      summary: '第一次 lift，将末端抬离接触区，解除推送接触。',
      linesTemplate: [
        'push 结束后先 lift，是为了把“接触任务”与“抓取任务”切开。',
        '如果继续停留在低位，末端和场景之间仍然有潜在摩擦或遮挡，后续切换 grasp 会变脏。',
        '这一步是一个很典型的阶段收束动作：先退出，再重组，再进入下一类交互。',
        '抬升到安全高度后，手部复位和抓取准备会更干净。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's8',
      title: 'Re-init hand',
      doneLabel: '手部已复位',
      waitingText: '等待第二次 inithand…',
      summary: '再次初始化灵巧手，切换到抓取前的统一状态。',
      linesTemplate: [
        '前面经历过接触和推送，手部虽然未必明显变形，但重新归一能让 grasp 前的条件更稳定。',
        '这一步像是在告诉系统：接下来不再是“改变环境关系”，而是“真正取物”。',
        '把 inithand 放在这里，比放在最终 grasp 之后更有意义，因为它直接影响抓取入口姿态。',
        '完成后，末端就从操作态切到抓取态了。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's9',
      title: 'Grasp',
      doneLabel: '已抓取',
      waitingText: '等待 grasp…',
      summary: '执行 grasp，完成末端闭合与目标获取。',
      linesTemplate: [
        '到这一步，前面的 session、接近、下探、推送和复位都是在为 grasp 创造更高成功率的入口。',
        'grasp 不只是一个闭合动作，它依赖前面累积出的空间关系和末端状态。',
        '如果一开始就直接抓，流程会短，但真机上通常没有这么稳定。',
        '现在执行 grasp，逻辑上更像一次准备充分的收口，而不是碰运气的尝试。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's10',
      title: 'Lift after grasp',
      doneLabel: '任务完成',
      waitingText: '等待最终 lift…',
      summary: '抓取后抬升，带目标离开当前工作平面并结束本轮流程。',
      linesTemplate: [
        '最终的 lift 不是重复动作，而是对 grasp 结果的验证和收尾。',
        '只要目标能稳定随末端抬离工作面，这一轮操作链路就基本闭合了。',
        '从任务语义上看，这一步把“已接触目标”转成“已持有目标”。',
        '抬升完成后，本轮场景可以安全结束并做 session 收尾。'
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
      stepLabel: '创建会话',
      statusLabel: '等待执行 create session',
      execute: () =>
        robotApi.startSession({
          clutter_count: 4,
          target_name: 'cube'
        })
    },
    {
      stageId: 's2',
      stepLabel: '初始化机械臂',
      statusLabel: '等待执行 initarm',
      execute: () => robotApi.initArm()
    },
    {
      stageId: 's3',
      stepLabel: '初始化灵巧手',
      statusLabel: '等待执行 inithand',
      execute: () => robotApi.initHand()
    },
    {
      stageId: 's4',
      stepLabel: '移动到 starfruit',
      statusLabel: '等待执行 move_to(starfruit)',
      execute: () => robotApi.moveTo({ name: 'starfruit' })
    },
    {
      stageId: 's5',
      stepLabel: '下探',
      statusLabel: '等待执行 lower',
      execute: () => robotApi.lower()
    },
    {
      stageId: 's6',
      stepLabel: '中心推送',
      statusLabel: '等待执行 push(0.1, center)',
      execute: () => robotApi.push({ dist_m: 0.1, side: 'center' })
    },
    {
      stageId: 's7',
      stepLabel: '第一次抬升',
      statusLabel: '等待执行 lift',
      execute: () => robotApi.lift()
    },
    {
      stageId: 's8',
      stepLabel: '手部复位',
      statusLabel: '等待执行 inithand',
      execute: () => robotApi.initHand()
    },
    {
      stageId: 's9',
      stepLabel: '执行抓取',
      statusLabel: '等待执行 grasp',
      execute: () => robotApi.grasp()
    },
    {
      stageId: 's10',
      stepLabel: '最终抬升',
      statusLabel: '等待执行 final lift',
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