// mockScripts.js

export const voiceCommandScripts = [
  '帮我把桌上那个红色的苹果抓起来，放到左边的篮子里。',
  '继续执行当前抓取流程。',
  '如果还挡着就继续把障碍物移开。'
]

export function createChaoticGraspStream() {
  return [
    { type: 'status', step: '任务理解', status: 'running', statusText: '解析任务中', text: '收到，开始分析杂乱场景中的抓取任务。' },
    { type: 'line', text: '正在识别场景中的目标物体与障碍物…', delay: 700 },
    { type: 'line', text: '已识别目标：红色苹果。', delay: 600 },
    { type: 'line', text: '已识别放置区域：左侧篮子。', delay: 500 },
    { type: 'line', text: '检测到障碍物：纸盒、塑料杯。', delay: 700 },
    { type: 'line', text: '当前判断：苹果暂时不可直接抓取，需要先清障。', delay: 800 },

    { type: 'status', step: '靠近目标', status: 'running', statusText: '观察目标中' },
    { type: 'line', text: '正在移动到苹果上方观察位…', delay: 800 },
    { type: 'line', text: '已到达苹果上方，开始局部遮挡检查。', delay: 650 },
    { type: 'line', text: '检测结果：纸盒遮挡主抓取通道。', delay: 700 },

    { type: 'status', step: '第一次清障', status: 'running', statusText: '移开纸盒中' },
    { type: 'line', text: '正在移动到纸盒上方…', delay: 760 },
    { type: 'line', text: '已对准纸盒，准备执行推障动作。', delay: 650 },
    { type: 'line', text: '正在将纸盒向右推开…', delay: 950 },
    { type: 'line', text: '纸盒已移开，主遮挡减弱。', delay: 700 },

    { type: 'status', step: '再次识别', status: 'running', statusText: '重新评估中' },
    { type: 'line', text: '正在重新评估抓取条件…', delay: 800 },
    { type: 'line', text: '检测结果：塑料杯仍干扰机械手接近路径。', delay: 750 },
    { type: 'line', text: '当前仍不满足稳定抓取条件。', delay: 700 },

    { type: 'status', step: '第二次清障', status: 'running', statusText: '移开塑料杯中' },
    { type: 'line', text: '正在移动到塑料杯上方…', delay: 760 },
    { type: 'line', text: '已对准塑料杯，准备执行拉障动作。', delay: 650 },
    { type: 'line', text: '正在将塑料杯拉离抓取路径…', delay: 980 },
    { type: 'line', text: '塑料杯已移开。', delay: 650 },

    { type: 'status', step: '确认抓取条件', status: 'running', statusText: '抓取窗口确认中' },
    { type: 'line', text: '正在第三次识别抓取窗口…', delay: 850 },
    { type: 'line', text: '识别结果：苹果上方空间已打开。', delay: 650 },
    { type: 'line', text: '当前判断：目标已具备稳定抓取条件。', delay: 700 },

    { type: 'status', step: '执行抓取', status: 'running', statusText: '抓取中' },
    { type: 'line', text: '正在移动到苹果抓取预备位…', delay: 820 },
    { type: 'line', text: '轨迹检查通过，准备柔性闭合手指。', delay: 700 },
    { type: 'line', text: '正在执行柔性抓取…', delay: 1000 },
    { type: 'line', text: '苹果抓取成功，接触稳定。', delay: 700 },
    { type: 'line', text: '正在抬升目标并确认稳定性…', delay: 860 },
    { type: 'line', text: '抬升完成，未检测到滑移。', delay: 650 },

    { type: 'status', step: '放置目标', status: 'running', statusText: '运输与放置中' },
    { type: 'line', text: '正在移动到左侧篮子上方…', delay: 900 },
    { type: 'line', text: '已到达放置位，准备释放目标。', delay: 650 },
    { type: 'line', text: '正在放置苹果…', delay: 900 },
    { type: 'line', text: '苹果已成功放入左侧篮子。', delay: 700 },

    { type: 'status', step: '任务完成', status: 'done', statusText: '任务已完成', text: '任务完成。已在杂乱场景中完成识别、两次清障、抓取和放置。' }
  ]
}