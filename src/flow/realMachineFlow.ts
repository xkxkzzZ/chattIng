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
      summary: '先把这次抓魔方任务的上下文固定下来，再进入动作执行。',
      linesTemplate: [
        '用户现在的意图很明确：目标是抓取魔方，不是单纯碰一下或者推动一下。',
        '这一步先把场景对象固定下来，后面的动作都会围绕这个任务目标展开。',
        '桌面不是空的，环境里默认还有其他物体，所以后面的路径不能按理想空场景来想。',
        '先把任务边界说清楚，后面每一步才知道是在为“接近、整理还是抓取”服务。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's2',
      title: '机械臂回到可控起始位',
      doneLabel: '机械臂已就绪',
      waitingText: '等待初始化机械臂…',
      summary: '先把机械臂带回可预期状态，减少上一轮动作残留影响。',
      linesTemplate: [
        '刚开始时我不急着贴近目标，先把机械臂状态拉回到更干净的起点。',
        '真机里上一轮任务留下的姿态、末端朝向、路径历史，都会影响下一步接近质量。',
        '先稳住机械臂，比一上来就冲向目标更像真正可复现的执行方式。',
        '后面不管是移动到参照物，还是下探接触，都会更容易收敛。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's3',
      title: '整理手部进入抓取准备态',
      doneLabel: '手部已准备',
      waitingText: '等待初始化灵巧手…',
      summary: '先把手型整理好，避免末端形态影响后续接近。',
      linesTemplate: [
        '虽然还没正式抓，但手部状态已经会影响路径质量和接近空间。',
        '如果手型带着上一步的残留姿态，靠近物体时很容易出现轮廓外扩或者干涉。',
        '所以这里先把灵巧手收回到统一的准备态，后面下探和推送都更稳定。',
        '这一步做完以后，机械臂和手部才算真正站在同一个起跑线上。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's4',
      title: '先去杯子附近占工作位',
      doneLabel: '工作位已建立',
      waitingText: '等待移动到 starfruit…',
      summary: '先去 starfruit 附近，不是因为目标变了，而是那里更适合建立接触前的工作位。',
      linesTemplate: [
        '这一步不是直接扑向魔方，而是先去 starfruit 附近占一个更容易操作的参照位置。',
        '如果桌面有杂物，直接从远处对着魔方落下去，路径通常不够干净。',
        '先到一个中间工作位，相当于把“大范围接近”拆成“接近 + 局部操作”两段。',
        '这样后面 lower 和 push 的动作含义也会更清楚，不会显得生硬。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's5',
      title: '下降到可作用高度',
      doneLabel: '已到工作高度',
      waitingText: '等待 lower…',
      summary: '从观察高度进入真正会发生物理交互的高度。',
      linesTemplate: [
        '到达工作位以后，我先把高度降下来，让末端进入能真正作用到物体关系的位置。',
        '这一步本质上是在切换模式：从“看和接近”切到“准备接触和调整”。',
        '如果不先 lower，后面的 push 很可能只是高位空推，或者作用线不稳定。',
        '所以这一步虽然简单，但它决定后面的接触是不是有效。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's6',
      title: '轻推整理路径',
      doneLabel: '路径已整理',
      waitingText: '等待 push…',
      summary: '沿中心方向做一次短距离推送，微调局部关系，为抓取腾出入口。',
      linesTemplate: [
        '现在不急着抓，我更想先把入口整理得干净一点。',
        '这次推送距离只有 0.1m，说明目标不是大范围重排，而是做一次受控的小调整。',
        '方向选在 center，更像是在沿当前中线把局部关系摆顺，减少左右侧的不确定性。',
        '这种动作在真机里最容易因为接触、摩擦或者边缘顶住而变得不顺，所以我会特别关注它的结果。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's7',
      title: '退出接触区重新评估',
      doneLabel: '已退出接触区',
      waitingText: '等待第一次 lift…',
      summary: '推送完成后先抬起，解除接触，再切换到抓取思路。',
      linesTemplate: [
        '接触动作一结束，我先把末端抬起来，不让手一直压在场景里。',
        '这不是重复动作，而是在故意把“整理环境”和“抓取目标”分开。',
        '你给的几段 timeline 里，清障或推动阶段一旦不顺，都会先 lift 再重来，这种节奏更像真机。', 
        '所以这一步的意义是退出、观察、重整，而不是单纯上抬。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's8',
      title: '重新整理手型准备收口',
      doneLabel: '抓取前状态已统一',
      waitingText: '等待第二次 inithand…',
      summary: '推送后重新整理手型，切换到真正的抓取准备态。',
      linesTemplate: [
        '前面经历了接触和推送，哪怕没有明显报错，手部状态也可能已经不如最开始那样干净。',
        '抓取动作最怕入口姿态不一致，所以这里我宁愿多做一次整理。',
        '现在任务重点已经从“把周围关系摆顺”切到“准备把目标拿起来”。',
        '这一步做完以后，后面的 grasp 才像一次认真收口，而不是顺手一抓。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's9',
      title: '执行抓取',
      doneLabel: '已抓住目标',
      waitingText: '等待 grasp…',
      summary: '在入口更干净、手型更统一的前提下执行抓取。',
      linesTemplate: [
        '到这里，前面的接近、下探、整理、退出、复位，其实都在为这一刻服务。',
        'grasp 本身只是一个短动作，但它吃的是前面所有步骤积累下来的条件。',
        '如果一开始就直接抓，路径会更短，但真机成功率通常不会更高。',
        '现在再收口，逻辑上更像是“时机到了”，而不是“先试试看”。'
      ],
      lines: [],
      detailLines: [],
      state: 'waiting'
    },
    {
      id: 's10',
      title: '抓取后抬升验证结果',
      doneLabel: '任务完成',
      waitingText: '等待最终 lift…',
      summary: '抓住以后抬起来，确认目标能稳定离开工作平面。',
      linesTemplate: [
        '最后这次 lift 是在验证抓取结果，不是简单收尾。',
        '只要魔方能跟着末端一起离开当前平面，这条动作链路就算闭合了。',
        '这一步会把“我碰到了目标”转换成“我已经把目标拿起来了”。',
        '抬升完成以后，这轮抓魔方任务就可以结束。'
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
      sceneReason: '先把这次抓魔方任务的对象关系固定下来，后面的动作才能围绕同一个目标连续推进。',
      successNote: '任务上下文已经建立，后续动作可以开始收敛到抓取目标。',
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
      sceneReason: '先回到可控起始位，避免上一轮残留姿态直接污染这次接近路径。',
      successNote: '机械臂已经回到更稳定的起始状态，可以开始靠近场景。',
      execute: () => robotApi.initArm()
    },
    {
      stageId: 's3',
      stepLabel: '初始化灵巧手',
      statusLabel: '准备初始化灵巧手',
      actionName: 'inithand',
      sceneReason: '先统一手部形态，避免末端轮廓在接近阶段带来额外干涉。',
      successNote: '手型已经整理好，接近和接触动作会更自然。',
      execute: () => robotApi.initHand()
    },
    {
      stageId: 's4',
      stepLabel: '靠近工作位',
      statusLabel: '准备移动到 starfruit',
      actionName: "move_to('starfruit')",
      sceneReason: '先去 starfruit 附近占一个中间工作位，让后面的下探和整理动作更容易落地。',
      successNote: '已经到达局部工作位，接下来可以进入接触高度。',
      execute: () => robotApi.moveTo({ name: 'starfruit' })
    },
    {
      stageId: 's5',
      stepLabel: '下降到工作高度',
      statusLabel: '准备 lower',
      actionName: 'lower',
      sceneReason: '先从接近高度降到可作用高度，让后面的局部整理真正发生在有效接触区。',
      successNote: '当前高度已经适合执行局部整理动作。',
      execute: () => robotApi.lower()
    },
    {
      stageId: 's6',
      stepLabel: '整理抓取入口',
      statusLabel: '准备 push',
      actionName: "push('center', 0.1)",
      sceneReason: '先用一次短距离中心推送，把局部关系摆顺，让抓取入口更干净。',
      successNote: '入口已经做过一次整理，后面可以先退出再切换到抓取思路。',
      possibleStuck: {
        enabled: true,
        hint: '接触阶段通常最容易因为边缘顶住、摩擦增大或者局部碰撞而发涩。'
      },
      execute: () => robotApi.push({ dist_m: 0.1, side: 'center' })
    },
    {
      stageId: 's7',
      stepLabel: '退出接触区',
      statusLabel: '准备 lift',
      actionName: 'lift',
      sceneReason: '接触动作结束后先抬起，解除持续接触，再重新组织抓取姿态。',
      successNote: '已经离开接触区，现在可以切到抓取准备态。',
      execute: () => robotApi.lift()
    },
    {
      stageId: 's8',
      stepLabel: '重整抓取手型',
      statusLabel: '准备再次 inithand',
      actionName: 'inithand',
      sceneReason: '推送后重新统一手型，减少抓取入口姿态漂移。',
      successNote: '抓取前状态已经重新统一，可以准备收口。',
      execute: () => robotApi.initHand()
    },
    {
      stageId: 's9',
      stepLabel: '抓取魔方',
      statusLabel: '准备 grasp',
      actionName: 'grasp',
      sceneReason: '前面的动作已经把入口清理得更适合抓取，现在该真正把目标拿起来了。',
      successNote: '目标已经被末端接管，接下来只需要抬起验证稳定性。',
      execute: () => robotApi.grasp()
    },
    {
      stageId: 's10',
      stepLabel: '抬起验证结果',
      statusLabel: '准备最终 lift',
      actionName: 'lift',
      sceneReason: '抓到以后抬离工作面，确认这次抓取不是擦碰到，而是已经稳定带起目标。',
      successNote: '魔方已经被带离工作面，这轮任务可以结束。',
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