// mockScripts.js

export const voiceCommandScripts = [
  '帮我把桌上那个红色的苹果抓起来，放到左边的篮子里。',
  '继续执行当前抓取流程。',
  '如果还挡着就继续把障碍物移开。'
]

export function createChaoticGraspFlow() {
  return [
    {
      kind: 'assistant',
      step: '任务理解',
      status: 'running',
      statusText: '解析任务中',
      text: '收到。我会先在杂乱场景中识别目标物体与周围遮挡关系，然后逐步清障并执行抓取。'
    },
    {
      kind: 'tool',
      step: '场景感知',
      status: 'running',
      statusText: '识别场景中',
      name: 'vision.detect_scene',
      desc: '识别目标物体、容器和桌面障碍物',
      delay: 900,
      summary: '识别到红色苹果、左侧篮子，以及 2 个遮挡物；当前不可直接抓取。'
    },
    {
      kind: 'assistant',
      step: '分析场景',
      status: 'running',
      statusText: '目标已识别',
      text: '已识别到目标为红色苹果，但苹果上方和右前侧存在遮挡。当前状态不可直接抓取，需要先清理障碍物。'
    },
    {
      kind: 'tool',
      step: '移动到目标上方',
      status: 'running',
      statusText: '靠近目标中',
      name: 'arm.move_above_target',
      desc: '移动到苹果上方观察位',
      delay: 800,
      summary: '已到达苹果上方观察位，开始局部检查遮挡情况。'
    },
    {
      kind: 'tool',
      step: '局部重识别',
      status: 'running',
      statusText: '检查遮挡中',
      name: 'vision.check_occlusion',
      desc: '局部检查苹果抓取通道是否畅通',
      delay: 850,
      summary: '纸盒挡住抓取通道，建议先向右推开。'
    },
    {
      kind: 'assistant',
      step: '决定清障策略',
      status: 'running',
      statusText: '规划清障中',
      text: '检测到纸盒遮挡了抓取通道。我将先移动到纸盒上方，并尝试将其向右推开。'
    },
    {
      kind: 'tool',
      step: '移动到障碍物上方',
      status: 'running',
      statusText: '接近障碍物中',
      name: 'arm.move_above_obstacle',
      desc: '移动到纸盒上方',
      delay: 760,
      summary: '已对准纸盒上方，准备执行推障动作。'
    },
    {
      kind: 'tool',
      step: '执行推障',
      status: 'running',
      statusText: '移开障碍物中',
      name: 'manipulation.push_obstacle',
      desc: '将纸盒向右推开',
      delay: 1000,
      summary: '纸盒已向右移开，主遮挡减弱。'
    },
    {
      kind: 'tool',
      step: '再次识别',
      status: 'running',
      statusText: '复查可抓取性',
      name: 'vision.recheck_graspability',
      desc: '再次判断苹果是否可抓取',
      delay: 900,
      summary: '仍存在塑料杯干扰，暂不满足稳定抓取条件。'
    },
    {
      kind: 'assistant',
      step: '二次清障',
      status: 'running',
      statusText: '仍需清障',
      text: '纸盒已移开，但路径上仍有塑料杯干扰。当前仍不适合直接抓取，我将继续清理第二个障碍物。'
    },
    {
      kind: 'tool',
      step: '移动到第二个障碍物',
      status: 'running',
      statusText: '接近第二障碍物',
      name: 'arm.move_above_obstacle',
      desc: '移动到塑料杯上方',
      delay: 760,
      summary: '已到达塑料杯上方，准备执行拉障动作。'
    },
    {
      kind: 'tool',
      step: '执行拉障',
      status: 'running',
      statusText: '移开第二障碍物中',
      name: 'manipulation.pull_obstacle',
      desc: '将塑料杯拉开',
      delay: 1080,
      summary: '塑料杯已移出抓取路径。'
    },
    {
      kind: 'tool',
      step: '第三次识别',
      status: 'running',
      statusText: '确认抓取窗口',
      name: 'vision.recheck_graspability',
      desc: '确认苹果是否已具备稳定抓取条件',
      delay: 900,
      summary: '抓取窗口已打开，苹果可稳定抓取。'
    },
    {
      kind: 'assistant',
      step: '准备抓取',
      status: 'running',
      statusText: '抓取条件满足',
      text: '障碍物已清理完成，苹果上方抓取空间已打开。现在开始执行柔性抓取。'
    },
    {
      kind: 'tool',
      step: '移动到抓取位',
      status: 'running',
      statusText: '对准抓取位',
      name: 'planner.move_to_grasp_pose',
      desc: '移动到苹果抓取预备位',
      delay: 820,
      summary: '已完成抓取位对准，轨迹安全。'
    },
    {
      kind: 'tool',
      step: '执行抓取',
      status: 'running',
      statusText: '抓取中',
      name: 'hand.soft_grasp',
      desc: '以柔性模式抓取苹果',
      delay: 1100,
      summary: '苹果抓取成功，接触稳定。'
    },
    {
      kind: 'tool',
      step: '抬升确认',
      status: 'running',
      statusText: '抬升目标中',
      name: 'arm.lift_object',
      desc: '抬升苹果并确认抓取稳定性',
      delay: 860,
      summary: '目标已抬升，未检测到滑移。'
    },
    {
      kind: 'tool',
      step: '移动到放置位',
      status: 'running',
      statusText: '运输目标中',
      name: 'planner.move_to_place_pose',
      desc: '移动到左侧篮子上方',
      delay: 950,
      summary: '已到达篮子上方，准备放置。'
    },
    {
      kind: 'tool',
      step: '执行放置',
      status: 'running',
      statusText: '放置中',
      name: 'hand.release_object',
      desc: '在篮子上方释放苹果',
      delay: 900,
      summary: '苹果已成功放入左侧篮子。'
    },
    {
      kind: 'assistant',
      step: '任务完成',
      status: 'done',
      statusText: '任务已完成',
      text: '任务完成。系统在杂乱场景中先后识别并移除了两个障碍物，确认苹果可抓取后完成抓取与放置，最终已将红色苹果稳定放入左侧篮子。'
    }
  ]
}