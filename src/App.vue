<template>
  <div class="min-h-screen bg-slate-100 flex items-center justify-center p-6">
    <div class="relative w-[390px] h-[844px] bg-white rounded-[44px] shadow-2xl shadow-slate-300/60 border border-slate-200/80 flex flex-col overflow-hidden">

      <!-- 顶部状态栏 -->
      <div class="flex items-center justify-between px-7 pt-4 pb-1 shrink-0">
        <span class="text-[11px] font-semibold text-slate-500">9:41</span>
        <div class="flex items-center gap-1.5 text-slate-500">
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 0 0-6 0zm-4-4 2 2a7.074 7.074 0 0 1 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/></svg>
          <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/></svg>
        </div>
      </div>

      <!-- 标题栏 -->
      <div class="flex items-center gap-3 px-5 py-3 border-b border-slate-100 shrink-0">
        <div class="relative shrink-0">
          <div class="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow">
            <svg class="w-4.5 h-4.5 text-white" style="width:18px;height:18px" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 1 1 3 0m-3 6a1.5 1.5 0 0 0 3 0m0 0V8m0 5.5v.5m0-6V8a1.5 1.5 0 0 1 3 0v6m0 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0 3 0V8a1.5 1.5 0 0 0-3 0v5.5"/>
            </svg>
          </div>
          <span class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white"
            :class="sceneStatus === 'done' ? 'bg-emerald-400' : sceneStatus === 'running' ? 'bg-blue-400 animate-pulse' : 'bg-slate-300'">
          </span>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-[14px] font-semibold text-slate-800 leading-tight">灵巧手控制助手</p>
          <p class="text-[11px] font-medium mt-0.5"
            :class="sceneStatus === 'done' ? 'text-emerald-500' : sceneStatus === 'running' ? 'text-blue-500' : 'text-slate-400'">
            {{ statusText }}
          </p>
        </div>
        <div class="flex items-center gap-1.5">
          <span class="text-[10px] px-2 py-0.5 rounded-full font-medium"
            :class="sceneStatus === 'done' ? 'bg-emerald-50 text-emerald-600' : sceneStatus === 'running' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-500'">
            {{ sceneStatus === 'done' ? '已完成' : sceneStatus === 'running' ? '运行中' : '待机' }}
          </span>
        </div>
      </div>

      <!-- 消息区 -->
      <div class="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50/60" style="scrollbar-width:none" ref="chatRef">
        <!-- 时间戳 -->
        <div class="flex justify-center">
          <span class="text-[10px] text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">今天 09:41</span>
        </div>

        <template v-for="item in messages" :key="item.id">
          <!-- 普通消息 -->
          <div v-if="item.type === 'message'" class="flex items-end gap-2"
            :class="item.role === 'human' ? 'flex-row-reverse' : 'flex-row'">

            <!-- 头像 -->
            <div v-if="item.role === 'assistant'" class="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-0.5 shadow-sm">
              <svg style="width:14px;height:14px" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 1 1 3 0m-3 6a1.5 1.5 0 0 0 3 0m0 0V8m0 5.5v.5m0-6V8a1.5 1.5 0 0 1 3 0v6m0 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0 3 0V8a1.5 1.5 0 0 0-3 0v5.5"/>
              </svg>
            </div>

            <div class="max-w-[76%] space-y-0.5">
              <!-- 语音气泡 -->
              <template v-if="item.role === 'human' && item.voiceStyle">
                <div class="bg-blue-500 rounded-2xl rounded-br-md px-3.5 py-3 shadow-sm shadow-blue-200">
                  <!-- 顶部标签行 -->
                  <div class="flex items-center justify-between mb-2.5">
                    <div class="flex items-center gap-1.5">
                      <svg style="width:12px;height:12px" fill="white" viewBox="0 0 24 24" class="opacity-80">
                        <path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 15 6.7 12H5c0 3.41 2.72 6.23 6 6.72V21h2v-2.28c3.28-.49 6-3.31 6-6.72h-1.7z"/>
                      </svg>
                      <span class="text-[10px] text-blue-100 font-medium tracking-wide">语音识别</span>
                    </div>
                    <span class="text-[10px] text-blue-200">{{ item.duration }}</span>
                  </div>
                  <!-- 波形 -->
                  <div class="flex items-end gap-[2.5px] h-6 mb-2.5">
                    <div v-for="(h, i) in voiceBars" :key="i"
                      class="rounded-full bg-white/70"
                      :style="`width:3px;height:${h * 1.05}px`">
                    </div>
                  </div>
                  <!-- 文字 -->
                  <p class="text-[13px] text-white leading-relaxed">{{ item.text }}</p>
                </div>
                <p class="text-[10px] text-slate-400 text-right pr-1">09:42</p>
              </template>

              <!-- 助手气泡 -->
              <template v-else-if="item.role === 'assistant'">
                <div class="bg-white border border-slate-100 rounded-2xl rounded-tl-md px-3.5 py-2.5 shadow-sm">
                  <p class="text-[13px] text-slate-700 leading-relaxed">{{ item.text }}<span v-if="item.streaming" class="inline-block w-0.5 h-3.5 bg-blue-400 ml-0.5 align-middle animate-[blink_0.9s_ease-in-out_infinite]"></span></p>
                </div>
                <p class="text-[10px] text-slate-400 pl-1">09:42</p>
              </template>
            </div>
          </div>

          <!-- 工具调用卡片 -->
          <div v-else class="mx-1">
            <div class="rounded-2xl border overflow-hidden shadow-sm"
              :class="item.state === 'done' ? 'bg-white border-slate-200' : 'bg-sky-50/80 border-sky-200/60'">

              <!-- 卡片头 -->
              <div class="flex items-center justify-between px-3.5 py-2.5">
                <div class="flex items-center gap-2">
                  <div class="w-6 h-6 rounded-lg flex items-center justify-center"
                    :class="item.state === 'done' ? 'bg-emerald-100' : 'bg-sky-100'">
                    <svg style="width:13px;height:13px" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"
                      :class="item.state === 'done' ? 'text-emerald-600' : 'text-sky-600'">
                      <path v-if="item.state === 'done'" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                      <path v-else stroke-linecap="round" stroke-linejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 0 0-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 0 0-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 0 0-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 0 0-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 0 0 1.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><circle v-if="item.state !== 'done'" cx="12" cy="12" r="3" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <div class="flex items-center gap-1.5">
                      <span class="text-[10px] font-semibold uppercase tracking-wider"
                        :class="item.state === 'done' ? 'text-slate-400' : 'text-sky-600'">Tool Call</span>
                      <code class="text-[11px] font-mono font-semibold"
                        :class="item.state === 'done' ? 'text-slate-600' : 'text-sky-800'">{{ item.name }}</code>
                    </div>
                    <p class="text-[10px] text-slate-400 mt-0.5">{{ item.desc }}</p>
                  </div>
                </div>
                <!-- 状态标签 -->
                <div class="flex items-center gap-1.5 shrink-0">
                  <template v-if="item.state === 'waiting'">
                    <div class="flex gap-0.5">
                      <span class="w-1 h-1 rounded-full bg-sky-400 animate-bounce" style="animation-delay:0ms"></span>
                      <span class="w-1 h-1 rounded-full bg-sky-400 animate-bounce" style="animation-delay:150ms"></span>
                      <span class="w-1 h-1 rounded-full bg-sky-400 animate-bounce" style="animation-delay:300ms"></span>
                    </div>
                    <span class="text-[10px] text-sky-500 font-medium">调用中</span>
                  </template>
                  <template v-else-if="item.state === 'running'">
                    <svg class="w-3 h-3 animate-spin text-blue-500" fill="none" viewBox="0 0 24 24">
                      <circle class="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
                      <path class="opacity-80" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    <span class="text-[10px] text-blue-500 font-medium">返回中</span>
                  </template>
                  <template v-else>
                    <span class="text-[10px] text-emerald-500 font-medium">完成</span>
                  </template>
                </div>
              </div>

              <!-- 结果代码块 -->
              <div v-if="item.result || item.state === 'running'" class="mx-3 mb-3 rounded-xl overflow-hidden border border-slate-200/80">
                <div class="flex items-center justify-between bg-slate-800 px-3 py-1.5">
                  <span class="text-[10px] text-slate-400 font-mono">response.json</span>
                  <span class="text-[10px] text-emerald-400 font-mono">200 OK</span>
                </div>
                <pre class="bg-slate-900 text-[11px] font-mono leading-relaxed text-emerald-300 px-3 py-2.5 overflow-x-auto whitespace-pre-wrap break-words">{{ item.result }}<span v-if="item.state === 'running'" class="inline-block w-1.5 h-3 bg-emerald-400 ml-0.5 align-middle animate-[blink_0.7s_ease-in-out_infinite]"></span></pre>
              </div>

            </div>
          </div>
        </template>
      </div>

      <!-- 底部面板 -->
      <div class="shrink-0 border-t border-slate-100 bg-white">
        <!-- 任务信息栏（紧凑） -->
        <div class="flex items-center gap-3 px-5 py-2 bg-slate-50/70 border-b border-slate-100">
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] text-slate-400">步骤</span>
            <span class="text-[10px] font-semibold text-slate-600">{{ currentStep }}</span>
          </div>
          <span class="w-px h-3 bg-slate-200"></span>
          <div class="flex items-center gap-1.5">
            <span class="text-[10px] text-slate-400">进度</span>
            <span class="text-[10px] font-semibold text-slate-600">{{ currentIndex + 1 }}/{{ script.length }}</span>
          </div>
          <span class="w-px h-3 bg-slate-200"></span>
          <div class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full" :class="isStreaming ? 'bg-blue-400 animate-pulse' : 'bg-slate-300'"></span>
            <span class="text-[10px] text-slate-400">{{ isStreaming ? '流式输出中' : '空闲' }}</span>
          </div>
          <div class="ml-auto flex items-center gap-1">
            <span class="text-[10px] text-slate-400">{{ mockTask.objectName }}</span>
            <svg style="width:10px;height:10px" class="text-slate-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
            <span class="text-[10px] text-slate-500 font-medium">{{ mockTask.targetName }}</span>
          </div>
        </div>

        <!-- 语音输入区 -->
        <div class="px-4 py-3 space-y-3">
          <!-- 语音波形可视化（录音时显示） -->
          <div class="flex items-center justify-center gap-1 h-10"
            :class="isListening ? 'opacity-100' : 'opacity-0 pointer-events-none'">
            <div v-for="(h, i) in liveWave" :key="i"
              class="rounded-full bg-blue-400 transition-all duration-75"
              :style="`width:3px;height:${h}px`">
            </div>
            <span class="ml-2 text-[11px] text-blue-500 font-medium animate-pulse">聆听中…</span>
          </div>

          <!-- 输入行 -->
          <div class="flex items-center gap-2.5">
            <div class="flex-1 flex items-center bg-slate-50 border rounded-2xl px-3.5 py-2 gap-2 transition-all"
              :class="isListening ? 'border-blue-300 bg-blue-50/40 ring-2 ring-blue-100' : 'border-slate-200'">
              <input
                v-model="inputText"
                type="text"
                placeholder="或输入文字指令…"
                class="flex-1 bg-transparent text-[13px] text-slate-700 placeholder-slate-400 outline-none min-w-0"
              />
              <button v-if="inputText"
                class="shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                <svg style="width:12px;height:12px" fill="white" viewBox="0 0 24 24">
                  <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/>
                </svg>
              </button>
            </div>

            <!-- 麦克风按钮 -->
            <button
              @mousedown="startListening"
              @mouseup="stopListening"
              @touchstart.prevent="startListening"
              @touchend.prevent="stopListening"
              class="relative shrink-0 w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-all duration-200 select-none active:scale-95"
              :class="isListening ? 'bg-red-500 shadow-red-200 scale-110' : 'bg-blue-500 shadow-blue-200 hover:bg-blue-600'">
              <span v-if="isListening" class="absolute inset-0 rounded-full bg-red-400/40 animate-ping"></span>
              <svg class="relative z-10" style="width:20px;height:20px" fill="white" viewBox="0 0 24 24">
                <path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 15 6.7 12H5c0 3.41 2.72 6.23 6 6.72V21h2v-2.28c3.28-.49 6-3.31 6-6.72h-1.7z"/>
              </svg>
            </button>
          </div>

          <!-- 快捷操作 + 控制按钮 -->
          <div class="flex items-center gap-2">
            <div class="flex gap-1.5 flex-1 overflow-x-auto" style="scrollbar-width:none">
              <button v-for="cmd in quickCmds" :key="cmd"
                class="shrink-0 text-[10px] bg-slate-50 border border-slate-200 text-slate-500 px-2.5 py-1 rounded-full hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors whitespace-nowrap">
                {{ cmd }}
              </button>
            </div>
            <div class="flex gap-1.5 shrink-0">
              <button class="h-8 px-3 rounded-xl text-[12px] font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                @click="resetFlow">重置</button>
              <button class="h-8 px-3 rounded-xl text-[12px] font-semibold transition-colors"
                :class="isBusy || isFinished ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'"
                @click="nextStep" :disabled="isBusy || isFinished">
                {{ isFinished ? '已完成' : isBusy ? '执行中…' : currentIndex < 0 ? '开始' : '下一步' }}
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { nextTick, ref, onUnmounted } from 'vue'

const chatRef = ref(null)
const messages = ref([])
const currentIndex = ref(-1)
const currentStep = ref('等待开始')
const sceneStatus = ref('idle')
const statusText = ref('硬件已连接 · 待机')
const isStreaming = ref(false)
const isBusy = ref(false)
const isFinished = ref(false)
const inputText = ref('')
const isListening = ref(false)
let activeTimer = null
let waveTimer = null

// 静态波形（用于历史语音消息）
const voiceBars = [6, 11, 18, 10, 22, 15, 8, 20, 13, 17, 10, 6, 14, 22, 12, 9, 17, 11, 20, 14, 8, 16]

// 实时波形（录音中动态更新）
const liveWave = ref(Array(36).fill(4))

const mockTask = { objectName: '红色苹果', targetName: '左侧篮子' }
const quickCmds = ['停止执行', '重新抓取', '松开手', '返回原位', '查看状态']

const script = [
  { type: 'streamMessage', step: '欢迎', status: 'running', statusText: '初始化中', role: 'assistant', text: '你好，我是灵巧手控制助手。请告诉我你想抓取什么物体。', speed: 55 },
  { type: 'message', step: '接收语音指令', status: 'running', statusText: '接收指令', role: 'human', voiceStyle: true, duration: '0:04', text: '帮我把桌上那个红色的苹果抓起来，放到左边的篮子里。' },
  { type: 'streamMessage', step: '意图理解', status: 'running', statusText: '分析指令中', role: 'assistant', text: '收到。我将先调用视觉识别模块，确认目标物体和放置位置的空间坐标。', speed: 48 },
  { type: 'skill', step: '调用视觉感知', status: 'running', statusText: '视觉识别中', name: 'vision.detect_objects', desc: '识别桌面物体并输出目标世界坐标', wait: 2200, resultSpeed: 14,
    result: '{\n  "objects": ["apple_red", "basket_left", "cup"],\n  "confidence": 0.97,\n  "apple_pos": [342, 218, 85],\n  "basket_pos": [120, 205, 52]\n}' },
  { type: 'streamMessage', step: '分析识别结果', status: 'running', statusText: '目标已定位', role: 'assistant', text: '视觉识别完成。红色苹果置信度 97%，坐标 (342, 218, 85)mm；左侧篮子坐标 (120, 205, 52)mm。接下来进行路径规划。', speed: 46 },
  { type: 'skill', step: '调用路径规划', status: 'running', statusText: '规划轨迹中', name: 'planner.compute_path', desc: '生成无碰撞抓取与放置轨迹', wait: 2600, resultSpeed: 14,
    result: '{\n  "waypoints": 6,\n  "collision_free": true,\n  "estimated_time_s": 4.2,\n  "algorithm": "RRT*"\n}' },
  { type: 'streamMessage', step: '确认规划结果', status: 'running', statusText: '路径已就绪', role: 'assistant', text: '路径规划完成，RRT* 算法生成 6 个无碰撞路径点，预计执行时间 4.2 秒。现在配置抓握参数。', speed: 48 },
  { type: 'skill', step: '配置抓握参数', status: 'running', statusText: '配置执行器', name: 'hand.set_grasp_config', desc: '设置五指协调抓取模式与力控参数', wait: 2000, resultSpeed: 14,
    result: '{\n  "mode": "precision_5finger",\n  "force_limit_n": 38,\n  "finger_spread_mm": 72,\n  "contact_stiffness": "soft"\n}' },
  { type: 'message', step: '用户追加指令', status: 'running', statusText: '等待确认', role: 'human', voiceStyle: true, duration: '0:03', text: '抓的时候轻一点，不要把苹果捏坏。' },
  { type: 'streamMessage', step: '调整执行策略', status: 'running', statusText: '执行中', role: 'assistant', text: '明白，已切换为柔性抓取策略，将接触冲击降低 40%，并开启实时力矩反馈闭环控制。苹果抓取成功，正在向左侧篮子移动……', speed: 44 },
  { type: 'streamMessage', step: '任务完成', status: 'done', statusText: '任务已完成', role: 'assistant', text: '放置完成。苹果已安全置入左侧篮子，落点偏差 < 5mm，机械手已归回初始位置。', speed: 50 },
]

function scrollToBottom() {
  nextTick(() => {
    if (chatRef.value) chatRef.value.scrollTop = chatRef.value.scrollHeight
  })
}

function clearActiveTimer() {
  if (activeTimer) { clearTimeout(activeTimer); clearInterval(activeTimer); activeTimer = null }
}

function resetFlow() {
  clearActiveTimer()
  messages.value = []
  currentIndex.value = -1
  currentStep.value = '等待开始'
  sceneStatus.value = 'idle'
  statusText.value = '硬件已连接 · 待机'
  isStreaming.value = false
  isBusy.value = false
  isFinished.value = false
}

function finishCheck() {
  if (currentIndex.value >= script.length - 1) isFinished.value = true
}

function pushPlainMessage(item) {
  messages.value.push({ id: `${Date.now()}-${Math.random()}`, type: 'message', role: item.role, text: item.text, voiceStyle: !!item.voiceStyle, duration: item.duration })
  scrollToBottom()
  isBusy.value = false
  finishCheck()
}

function streamAssistantMessage(item) {
  isBusy.value = true
  isStreaming.value = true
  const msg = { id: `${Date.now()}-${Math.random()}`, type: 'message', role: 'assistant', text: '', streaming: true }
  messages.value.push(msg)
  scrollToBottom()
  let idx = 0
  // 可变速：偶尔暂停模拟思考
  function tick() {
    if (idx >= item.text.length) {
      msg.streaming = false
      isStreaming.value = false
      isBusy.value = false
      finishCheck()
      return
    }
    const chunk = Math.random() < 0.15 ? 2 : 1
    msg.text += item.text.slice(idx, idx + chunk)
    idx += chunk
    scrollToBottom()
    const delay = Math.random() < 0.08 ? item.speed * 6 : item.speed + Math.random() * 20 - 10
    activeTimer = setTimeout(tick, Math.max(10, delay))
  }
  tick()
}

function pushSkillCard(item) {
  isBusy.value = true
  const card = { id: `${Date.now()}-${Math.random()}`, type: 'skill', name: item.name, desc: item.desc, result: '', state: 'waiting' }
  messages.value.push(card)
  scrollToBottom()
  activeTimer = setTimeout(() => {
    card.state = 'running'
    let idx = 0
    const full = item.result
    activeTimer = setInterval(() => {
      if (idx < full.length) {
        card.result += full[idx]
        idx++
        scrollToBottom()
      } else {
        clearInterval(activeTimer)
        activeTimer = null
        card.state = 'done'
        isBusy.value = false
        finishCheck()
      }
    }, item.resultSpeed || 14)
  }, item.wait || 1800)
}

function nextStep() {
  if (isBusy.value || isFinished.value) return
  const next = currentIndex.value + 1
  if (next >= script.length) { isFinished.value = true; return }
  currentIndex.value = next
  const item = script[next]
  currentStep.value = item.step
  sceneStatus.value = item.status
  statusText.value = item.statusText
  if (item.type === 'message') { pushPlainMessage(item); return }
  if (item.type === 'streamMessage') { streamAssistantMessage(item); return }
  if (item.type === 'skill') { pushSkillCard(item) }
}

// 语音实时波形
function startListening() {
  isListening.value = true
  waveTimer = setInterval(() => {
    liveWave.value = liveWave.value.map(() => Math.random() < 0.3 ? Math.random() * 6 + 2 : Math.random() * 22 + 4)
  }, 80)
}
function stopListening() {
  isListening.value = false
  clearInterval(waveTimer)
  liveWave.value = Array(36).fill(4)
}

onUnmounted(() => { clearActiveTimer(); clearInterval(waveTimer) })
</script>

<style scoped>
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>