export const REAL_ROBOT_FLOW = [
  {
    id: 's1',
    title: 'Observe current scene',
    doneLabel: '观察完成',
    waitingText: '等待观察当前场景…',
    summary: '先建立会话并检查当前作业上下文，准备进入后续动作。',
    llmLines: [
      '我先观察当前任务上下文，确认这次操作的场景配置。',
      '当前任务目标是建立一个 clutter_count = 4、target = cube 的执行会话。',
      '这一步不直接操作物体，只初始化本轮任务。'
    ],
    toolName: 'create session (4, cube)',
    requestPreview: {
      method: 'POST',
      path: '/session/start',
      body: { clutter_count: 4, target_name: 'cube' }
    },
    run: (api) => api.startSession({ clutter_count: 4, target_name: 'cube' })
  },
  {
    id: 's2',
    title: 'Initialize arm',
    doneLabel: '机械臂已就绪',
    waitingText: '等待机械臂初始化…',
    summary: '先让机械臂回到可控初始状态，避免后续动作基准不一致。',
    llmLines: [
      '接下来先初始化机械臂。',
      '这是执行任何接近动作前的基础准备步骤。',
      '初始化完成后，运动链和当前位置约束才更稳定。'
    ],
    toolName: 'initarm',
    requestPreview: {
      method: 'POST',
      path: '/actions/initarm'
    },
    run: (api) => api.initarm()
  },
  {
    id: 's3',
    title: 'Initialize hand',
    doneLabel: '灵巧手已就绪',
    waitingText: '等待灵巧手初始化…',
    summary: '初始化灵巧手，为推、抓等手部动作建立一致状态。',
    llmLines: [
      '现在初始化灵巧手。',
      '先把手部恢复到标准初始姿态，后面推和抓都会更可靠。',
      '这一阶段还不接触目标物。'
    ],
    toolName: 'inithand',
    requestPreview: {
      method: 'POST',
      path: '/actions/inithand'
    },
    run: (api) => api.inithand()
  },
  {
    id: 's4',
    title: 'Analyze occlusion and move to cup',
    doneLabel: '已到达 cup',
    waitingText: '等待移动至遮挡物…',
    summary: '分析可达路径后，先移动到 cup 附近，准备清障。',
    llmLines: [
      '我先分析遮挡情况。',
      '当前先把 cup 视作主要需要处理的遮挡对象。',
      '规划上先移动到 cup，再做进一步下探与推障动作。'
    ],
    toolName: 'moveto(cup)',
    requestPreview: {
      method: 'POST',
      path: '/actions/move_to',
      body: { name: 'cup' }
    },
    run: (api) => api.moveto('cup')
  },
  {
    id: 's5',
    title: 'Lower for contact',
    doneLabel: '已下探',
    waitingText: '等待下降接触高度…',
    summary: '将末端下降到适合交互的位置，为推障建立接触条件。',
    llmLines: [
      '已经到达 cup 附近，下一步需要降低高度。',
      '只有先下探到合适接触层，后续 push 才有效。',
      '这一步是为推障做准备。'
    ],
    toolName: 'lower',
    requestPreview: {
      method: 'POST',
      path: '/actions/lower'
    },
    run: (api) => api.lower()
  },
  {
    id: 's6',
    title: 'Push obstacle away',
    doneLabel: '推障完成',
    waitingText: '等待执行推障…',
    summary: '沿 center 方向推 0.1m，先清出一条可抓取路径。',
    llmLines: [
      '现在进入真正的清障动作。',
      '我的规划是 push(0.1, center)，先把遮挡从中间通道推开。',
      '执行后我会再进入抬升和重新准备手部的阶段。'
    ],
    toolName: 'push(0.1, center)',
    requestPreview: {
      method: 'POST',
      path: '/actions/push',
      body: { dist_m: 0.1, side: 'center' }
    },
    run: (api) => api.push(0.1, 'center')
  },
  {
    id: 's7',
    title: 'Lift after push',
    doneLabel: '已抬升',
    waitingText: '等待抬升复位…',
    summary: '推障后先抬升，避免拖碰环境并准备重新组织手部。',
    llmLines: [
      '推障完成后，我先抬升机械臂。',
      '这样可以避免与环境持续接触。',
      '抬升后再重新整理灵巧手，进入抓取阶段。'
    ],
    toolName: 'lift',
    requestPreview: {
      method: 'POST',
      path: '/actions/lift'
    },
    run: (api) => api.lift()
  },
  {
    id: 's8',
    title: 'Re-initialize hand before grasp',
    doneLabel: '抓取前手型已重置',
    waitingText: '等待抓取前手部初始化…',
    summary: '在抓取前重新初始化手部，保证抓取构型更稳定。',
    llmLines: [
      '在进入抓取前，我重新初始化一次灵巧手。',
      '这是为了把手型恢复到适合抓取的标准状态。',
      '接下来就进入 grasp。'
    ],
    toolName: 'inithand',
    requestPreview: {
      method: 'POST',
      path: '/actions/inithand'
    },
    run: (api) => api.inithand()
  },
  {
    id: 's9',
    title: 'Grasp target',
    doneLabel: '抓取完成',
    waitingText: '等待执行抓取…',
    summary: '清障和准备完成后，执行抓取闭合。',
    llmLines: [
      '遮挡已经处理，手型也已准备完成。',
      '现在进入抓取动作。',
      '抓取成功后还需要再抬升，确认物体已稳定离面。'
    ],
    toolName: 'grasp',
    requestPreview: {
      method: 'POST',
      path: '/actions/grasp'
    },
    run: (api) => api.grasp()
  },
  {
    id: 's10',
    title: 'Lift target',
    doneLabel: '抬升完成',
    waitingText: '等待抓取后抬升…',
    summary: '抓取后抬升，确认整个剧本完成。',
    llmLines: [
      '抓取完成，最后一步是抬升目标。',
      '抬升成功说明本轮从清障到抓取的流程已经闭环。',
      '这一步结束后，本次剧本完成。'
    ],
    toolName: 'lift',
    requestPreview: {
      method: 'POST',
      path: '/actions/lift'
    },
    run: (api) => api.lift()
  }
]