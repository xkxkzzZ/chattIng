<template>
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto max-w-[1480px] flex gap-6 items-start">
      <!-- 左：原聊天框，尽量保持不变 -->
      <div class="relative w-[390px] h-[844px] bg-white rounded-[44px] shadow-2xl shadow-slate-300/60 border border-slate-200/80 flex flex-col overflow-hidden shrink-0">
        <!-- 顶部状态栏 -->
        <div class="flex items-center justify-between px-7 pt-4 pb-1 shrink-0">
          <span class="text-[11px] font-semibold text-slate-500">{{ phoneTime }}</span>
          <div class="flex items-center gap-1.5 text-slate-500">
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3a4.237 4.237 0 0 0-6 0zm-4-4 2 2a7.074 7.074 0 0 1 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
            </svg>
            <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M15.67 4H14V2h-4v2H8.33C7.6 4 7 4.6 7 5.33v15.33C7 21.4 7.6 22 8.33 22h7.33c.74 0 1.34-.6 1.34-1.33V5.33C17 4.6 16.4 4 15.67 4z"/>
            </svg>
          </div>
        </div>

        <!-- 标题栏 -->
        <div class="flex items-center gap-3 px-5 py-3 border-b border-slate-100 shrink-0">
          <div class="relative shrink-0">
            <div class="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow">
              <svg style="width:18px;height:18px" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" class="text-white">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 1 1 3 0m-3 6a1.5 1.5 0 0 0 3 0m0 0V8m0 5.5v.5m0-6V8a1.5 1.5 0 0 1 3 0v6m0 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0 3 0V8a1.5 1.5 0 0 0-3 0v5.5"/>
              </svg>
            </div>
            <span
              class="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white"
              :class="sceneStatus === 'done' ? 'bg-emerald-400' : sceneStatus === 'running' ? 'bg-blue-400 animate-pulse' : sceneStatus === 'error' ? 'bg-rose-400' : 'bg-slate-300'"
            />
          </div>

          <div class="flex-1 min-w-0">
            <p class="text-[14px] font-semibold text-slate-800 leading-tight">灵巧手控制助手</p>
            <p
              class="text-[11px] font-medium mt-0.5"
              :class="sceneStatus === 'done' ? 'text-emerald-500' : sceneStatus === 'running' ? 'text-blue-500' : sceneStatus === 'error' ? 'text-rose-500' : 'text-slate-400'"
            >
              {{ statusText }}
            </p>
          </div>

          <div class="flex items-center gap-1.5">
            <span
              class="text-[10px] px-2 py-0.5 rounded-full font-medium"
              :class="sceneStatus === 'done' ? 'bg-emerald-50 text-emerald-600' : sceneStatus === 'running' ? 'bg-blue-50 text-blue-600' : sceneStatus === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'"
            >
              {{ sceneStatus === 'done' ? '已完成' : sceneStatus === 'running' ? '运行中' : sceneStatus === 'error' ? '异常' : '待机' }}
            </span>
          </div>
        </div>

        <!-- 消息区 -->
        <div ref="chatRef" class="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-slate-50/60" style="scrollbar-width:none">
          <div class="flex justify-center">
            <span class="text-[10px] text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-100 shadow-sm">
              今天 {{ phoneTime }}
            </span>
          </div>

          <template v-for="item in messages" :key="item.id">
            <div
              v-if="item.type === 'message'"
              class="flex items-end gap-2"
              :class="item.role === 'human' ? 'flex-row-reverse' : 'flex-row'"
            >
              <div
                v-if="item.role === 'assistant'"
                class="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-0.5 shadow-sm"
              >
                <svg style="width:14px;height:14px" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 1 1 3 0m-3 6a1.5 1.5 0 0 0 3 0m0 0V8m0 5.5v.5m0-6V8a1.5 1.5 0 0 1 3 0v6m0 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0 3 0V8a1.5 1.5 0 0 0-3 0v5.5"/>
                </svg>
              </div>

              <div class="max-w-[78%] space-y-0.5">
                <template v-if="item.role === 'human' && item.voiceStyle">
                  <div class="bg-blue-500 rounded-2xl rounded-br-md px-3.5 py-3 shadow-sm shadow-blue-200">
                    <div class="flex items-center justify-between mb-2.5">
                      <div class="flex items-center gap-1.5">
                        <svg style="width:12px;height:12px" fill="white" viewBox="0 0 24 24" class="opacity-80">
                          <path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 15 6.7 12H5c0 3.41 2.72 6.23 6 6.72V21h2v-2.28c3.28-.49 6-3.31 6-6.72h-1.7z"/>
                        </svg>
                        <span class="text-[10px] text-blue-100 font-medium tracking-wide">语音识别</span>
                      </div>
                      <span class="text-[10px] text-blue-200">{{ item.duration }}</span>
                    </div>

                    <div class="flex items-end gap-[2.5px] h-6 mb-2.5">
                      <div
                        v-for="(h, i) in voiceBars"
                        :key="i"
                        class="rounded-full bg-white/70"
                        :style="`width:3px;height:${h * 1.05}px`"
                      />
                    </div>

                    <p class="text-[13px] text-white leading-relaxed">{{ item.text }}</p>
                  </div>
                  <p class="text-[10px] text-slate-400 text-right pr-1">{{ item.time }}</p>
                </template>

                <template v-else-if="item.role === 'assistant'">
                  <div class="bg-white border border-slate-100 rounded-2xl rounded-tl-md px-3.5 py-2.5 shadow-sm">
                    <p class="text-[13px] text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {{ item.text }}
                      <span v-if="item.streaming" class="inline-block w-0.5 h-3.5 bg-blue-400 ml-0.5 align-middle animate-[blink_0.9s_ease-in-out_infinite]"></span>
                    </p>
                  </div>
                  <p class="text-[10px] text-slate-400 pl-1">{{ item.time }}</p>
                </template>
              </div>
            </div>
          </template>
        </div>

        <!-- 底部面板 -->
        <div class="shrink-0 border-t border-slate-100 bg-white">
          <div class="flex items-center gap-3 px-5 py-2 bg-slate-50/70 border-b border-slate-100">
            <div class="flex items-center gap-1.5">
              <span class="text-[10px] text-slate-400">步骤</span>
              <span class="text-[10px] font-semibold text-slate-600">{{ currentStep }}</span>
            </div>

            <span class="w-px h-3 bg-slate-200"></span>

            <div class="flex items-center gap-1.5">
              <span class="w-1.5 h-1.5 rounded-full" :class="isBusy ? 'bg-blue-400 animate-pulse' : 'bg-slate-300'"></span>
              <span class="text-[10px] text-slate-400">{{ isBusy ? '自动执行中' : '空闲' }}</span>
            </div>

            <div class="ml-auto flex items-center gap-1">
              <span class="text-[10px] text-slate-400">{{ mockTask.objectName }}</span>
              <svg style="width:10px;height:10px" class="text-slate-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
              </svg>
              <span class="text-[10px] text-slate-500 font-medium">{{ mockTask.targetName }}</span>
            </div>
          </div>

          <div class="px-4 py-3 space-y-3">
            <div class="flex items-center justify-center gap-1 h-10" :class="isListening ? 'opacity-100' : 'opacity-0 pointer-events-none'">
              <div
                v-for="(h, i) in liveWave"
                :key="i"
                class="rounded-full bg-blue-400 transition-all duration-75"
                :style="`width:3px;height:${h}px`"
              />
              <span class="ml-2 text-[11px] text-blue-500 font-medium animate-pulse">聆听中…</span>
            </div>

            <div class="flex items-center gap-2.5">
              <div
                class="flex-1 flex items-center bg-slate-50 border rounded-2xl px-3.5 py-2 gap-2 transition-all"
                :class="isListening ? 'border-blue-300 bg-blue-50/40 ring-2 ring-blue-100' : 'border-slate-200'"
              >
                <input
                  v-model="inputText"
                  type="text"
                  placeholder="或输入文字指令…"
                  class="flex-1 bg-transparent text-[13px] text-slate-700 placeholder-slate-400 outline-none min-w-0"
                />
                <button
                  v-if="inputText"
                  class="shrink-0 w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center"
                  @click="submitText"
                >
                  <svg style="width:12px;height:12px" fill="white" viewBox="0 0 24 24">
                    <path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/>
                  </svg>
                </button>
              </div>

              <button
                @mousedown="startListening"
                @mouseup="stopListening"
                @touchstart.prevent="startListening"
                @touchend.prevent="stopListening"
                class="relative shrink-0 w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-all duration-200 select-none active:scale-95"
                :class="isListening ? 'bg-red-500 shadow-red-200 scale-110' : 'bg-blue-500 shadow-blue-200 hover:bg-blue-600'"
              >
                <span v-if="isListening" class="absolute inset-0 rounded-full bg-red-400/40 animate-ping"></span>
                <svg class="relative z-10" style="width:20px;height:20px" fill="white" viewBox="0 0 24 24">
                  <path d="M12 15c1.66 0 3-1.34 3-3V6c0-1.66-1.34-3-3-3S9 4.34 9 6v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 15 6.7 12H5c0 3.41 2.72 6.23 6 6.72V21h2v-2.28c3.28-.49 6-3.31 6-6.72h-1.7z"/>
                </svg>
              </button>
            </div>

            <div class="flex items-center gap-2">
              <div class="flex gap-1.5 flex-1 overflow-x-auto" style="scrollbar-width:none">
                <button
                  v-for="cmd in quickCmds"
                  :key="cmd"
                  class="shrink-0 text-[10px] bg-slate-50 border border-slate-200 text-slate-500 px-2.5 py-1 rounded-full hover:bg-blue-50 hover:border-blue-200 hover:text-blue-600 transition-colors whitespace-nowrap"
                >
                  {{ cmd }}
                </button>
              </div>

              <div class="flex gap-1.5 shrink-0">
                <button
                  class="h-8 px-3 rounded-xl text-[12px] font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors"
                  @click="resetFlow"
                >
                  重置
                </button>
                <button
                  class="h-8 px-3 rounded-xl text-[12px] font-semibold transition-colors"
                  :class="sceneStatus === 'running' ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'"
                  @click="prepareFlow"
                  :disabled="sceneStatus === 'running'"
                >
                  生成流程
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右：新增调试确认面板 -->
      <div class="flex-1 h-[844px] bg-white rounded-[32px] border border-slate-200 shadow-xl overflow-hidden flex flex-col min-w-0">
        <div class="px-6 py-5 border-b border-slate-100 bg-slate-50/70">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h2 class="text-lg font-semibold text-slate-800">真机连接与调试确认</h2>
              <p class="text-sm text-slate-500 mt-1">每一条调用都会先进入待确认队列，只有手动确认后才会真正请求后端。</p>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-xs px-2.5 py-1 rounded-full"
                    :class="serverConnected ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'">
                {{ serverConnected ? 'Server 已连接' : '未连接' }}
              </span>
            </div>
          </div>

          <div class="grid grid-cols-[1fr_auto_auto_auto] gap-3 mt-4 items-center">
            <input
              v-model="serverBaseUrl"
              class="h-11 rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-blue-400"
              placeholder="http://192.168.1.10:8000"
            />
            <button
              class="h-11 px-4 rounded-2xl bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200"
              @click="connectServer"
            >
              检查连接
            </button>
            <button
              class="h-11 px-4 rounded-2xl bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 disabled:bg-slate-200 disabled:text-slate-400"
              :disabled="!debugQueue.length || !serverConnected || sceneStatus === 'running'"
              @click="confirmAndRunNext"
            >
              确认并执行下一条
            </button>
            <button
              class="h-11 px-4 rounded-2xl bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200"
              @click="runAllWithManualConfirmHint"
            >
              继续查看下一条
            </button>
          </div>
        </div>

        <div class="flex-1 overflow-y-auto p-5 bg-slate-50/50 space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-semibold text-slate-800">当前执行说明</h3>
              <span class="text-xs text-slate-400">严格按预设顺序执行</span>
            </div>
            <div class="mt-3 text-sm leading-7 text-slate-600">
              <div>1. create session (4, cube)</div>
              <div>2. initarm</div>
              <div>3. inithand</div>
              <div>4. moveto(cup)</div>
              <div>5. lower</div>
              <div>6. push(0.1 center)</div>
              <div>7. lift</div>
              <div>8. inithand</div>
              <div>9. grasp</div>
              <div>10. lift</div>
            </div>
          </div>

          <div
            v-for="(record, index) in debugQueue"
            :key="record.id"
            class="bg-white rounded-2xl border p-4"
            :class="record.status === 'success'
              ? 'border-emerald-200'
              : record.status === 'error'
                ? 'border-rose-200'
                : record.status === 'running'
                  ? 'border-blue-200'
                  : 'border-slate-200'"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="flex items-center gap-2">
                  <span class="w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs flex items-center justify-center font-semibold">
                    {{ index + 1 }}
                  </span>
                  <h4 class="text-sm font-semibold text-slate-800">{{ record.label }}</h4>
                </div>
                <p class="text-xs text-slate-500 mt-2">
                  {{ record.method }} {{ record.url }}
                </p>
              </div>

              <span
                class="text-xs px-2.5 py-1 rounded-full font-medium"
                :class="record.status === 'success'
                  ? 'bg-emerald-50 text-emerald-600'
                  : record.status === 'error'
                    ? 'bg-rose-50 text-rose-600'
                    : record.status === 'running'
                      ? 'bg-blue-50 text-blue-600'
                      : record.status === 'confirmed'
                        ? 'bg-amber-50 text-amber-600'
                        : 'bg-slate-100 text-slate-500'"
              >
                {{
                  record.status === 'success' ? '成功'
                  : record.status === 'error' ? '失败'
                  : record.status === 'running' ? '执行中'
                  : record.status === 'confirmed' ? '已确认'
                  : '待确认'
                }}
              </span>
            </div>

            <div class="grid grid-cols-2 gap-4 mt-4">
              <div class="min-w-0">
                <div class="text-xs font-semibold text-slate-500 mb-2">Request</div>
                <pre class="text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 overflow-auto text-slate-700">{{ pretty(record.requestBody ?? {}) }}</pre>
              </div>

              <div class="min-w-0">
                <div class="text-xs font-semibold text-slate-500 mb-2">Response</div>
                <pre class="text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 overflow-auto text-slate-700">{{ pretty(record.responseBody ?? {}) }}</pre>
              </div>
            </div>

            <p v-if="record.errorMessage" class="text-xs text-rose-500 mt-3">
              {{ record.errorMessage }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref } from 'vue'
import { createRobotApi, type DebugRecord } from '@/services/robotApi'
import { ROBOT_SCRIPT, buildDebugQueue, mockThinkingStream } from '@/services/robotFlow'

type ChatMessage = {
  id: string
  type: 'message'
  role: 'human' | 'assistant'
  text: string
  time: string
  streaming?: boolean
  voiceStyle?: boolean
  duration?: string
}

const chatRef = ref<HTMLElement | null>(null)
const messages = ref<ChatMessage[]>([])
const currentStep = ref('等待开始')
const sceneStatus = ref<'idle' | 'running' | 'done' | 'error'>('idle')
const statusText = ref('等待连接真实 server')
const isBusy = ref(false)
const inputText = ref('')
const isListening = ref(false)

const phoneTime = ref('09:41')
const voiceBars = [6, 11, 18, 10, 22, 15, 8, 20, 13, 17, 10, 6, 14, 22, 12, 9, 17, 11, 20, 14, 8, 16]
const liveWave = ref(Array(36).fill(4))

const mockTask = { objectName: 'cube', targetName: '清障后抓取' }
const quickCmds = ['停止执行', '重新检查障碍', '查看 session', '查看日志']

const serverBaseUrl = ref('http://127.0.0.1:8000')
const serverConnected = ref(false)
const debugQueue = ref<DebugRecord[]>([])
const currentDebugIndex = ref(0)

let waveTimer: number | null = null
let api = createRobotApi(serverBaseUrl.value)

const nextPendingRecord = computed(() => debugQueue.value[currentDebugIndex.value] || null)

function pretty(v: unknown) {
  return JSON.stringify(v, null, 2)
}

function nowTime() {
  const d = new Date()
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`
}

function scrollToBottom() {
  nextTick(() => {
    if (chatRef.value) {
      chatRef.value.scrollTop = chatRef.value.scrollHeight
    }
  })
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function createMsg(role: 'human' | 'assistant', text: string, streaming = false): ChatMessage {
  return {
    id: `${Date.now()}-${Math.random()}`,
    type: 'message',
    role,
    text,
    time: nowTime(),
    streaming,
  }
}

async function streamAssistantLines(lines: string[]) {
  const msg = createMsg('assistant', '', true)
  messages.value.push(msg)
  scrollToBottom()

  for (const line of lines) {
    const chunks = line.split('')
    for (const ch of chunks) {
      msg.text += ch
      scrollToBottom()
      await sleep(18)
    }
    msg.text += '\n'
    scrollToBottom()
    await sleep(220)
  }

  msg.streaming = false
  scrollToBottom()
}

function startListening() {
  isListening.value = true
  if (waveTimer) window.clearInterval(waveTimer)
  waveTimer = window.setInterval(() => {
    liveWave.value = liveWave.value.map(() => Math.floor(Math.random() * 28) + 4)
  }, 80)
}

function stopListening() {
  isListening.value = false
  if (waveTimer) {
    window.clearInterval(waveTimer)
    waveTimer = null
  }
  liveWave.value = Array(36).fill(4)
}

function submitText() {
  if (!inputText.value.trim()) return

  messages.value.push({
    id: `${Date.now()}-human`,
    type: 'message',
    role: 'human',
    text: inputText.value,
    time: nowTime(),
    voiceStyle: false,
  })

  inputText.value = ''
  scrollToBottom()
}

async function connectServer() {
  try {
    api = createRobotApi(serverBaseUrl.value)
    await api.health()
    serverConnected.value = true
    statusText.value = '真实 server 已连接 · 待机'
    messages.value.push(createMsg('assistant', '已连接真实 server。你可以先生成流程，然后在右侧逐条手动确认执行。'))
  } catch (error: any) {
    serverConnected.value = false
    statusText.value = 'server 连接失败'
    messages.value.push(createMsg('assistant', `连接失败：${error?.message || '未知错误'}`))
  } finally {
    scrollToBottom()
  }
}

async function prepareFlow() {
  debugQueue.value = buildDebugQueue()
  currentDebugIndex.value = 0
  sceneStatus.value = 'idle'
  isBusy.value = false
  currentStep.value = '流程已生成'
  statusText.value = serverConnected.value ? '等待人工确认下一条调用' : '请先连接真实 server'

  messages.value = []
  messages.value.push({
    id: 'human-seed',
    type: 'message',
    role: 'human',
    text: '请先观察情况，然后分析遮挡物，规划步骤，并一步一步执行。',
    time: nowTime(),
    voiceStyle: true,
    duration: '00:04',
  })

  await streamAssistantLines([
    '收到任务，我会先观察当前情况，再分析遮挡物是什么，然后规划分步动作。',
    '注意：所有工具调用都不会自动发起，必须等待右侧人工确认后才会执行。',
    '本次预置剧本已生成，接下来进入第 1 步。'
  ])

  const firstStep = ROBOT_SCRIPT[0]
  currentStep.value = firstStep.toolLabel
  await streamAssistantLines(mockThinkingStream(firstStep))
}

async function confirmAndRunNext() {
  if (!serverConnected.value) {
    messages.value.push(createMsg('assistant', '请先连接真实 server。'))
    scrollToBottom()
    return
  }

  const record = nextPendingRecord.value
  const step = ROBOT_SCRIPT[currentDebugIndex.value]

  if (!record || !step) {
    messages.value.push(createMsg('assistant', '全部步骤已执行完成。'))
    sceneStatus.value = 'done'
    statusText.value = '全部流程完成'
    scrollToBottom()
    return
  }

  record.status = 'confirmed'
  await sleep(150)
  record.status = 'running'
  record.startedAt = Date.now()
  isBusy.value = true
  sceneStatus.value = 'running'
  currentStep.value = step.toolLabel
  statusText.value = `等待 ${step.toolLabel} 返回`

  await streamAssistantLines([
    `【等待确认完成】开始执行：${step.toolLabel}`,
    `【工具调用】${step.method} ${step.url}`,
    `【说明】本次调用已发往真实 server，等待同步返回。`
  ])

  try {
    let response: unknown

    switch (step.id) {
      case 'create_session':
        response = await api.startSession({ clutter_count: 4, target_name: 'cube' })
        break
      case 'initarm':
        response = await api.initArm()
        break
      case 'inithand':
      case 'inithand_again':
        response = await api.initHand()
        break
      case 'moveto_cup':
        response = await api.moveTo({ name: 'cup' })
        break
      case 'lower':
        response = await api.lower()
        break
      case 'push_center':
        response = await api.push({ dist_m: 0.1, side: 'center' })
        break
      case 'lift_after_push':
      case 'lift_final':
        response = await api.lift()
        break
      case 'grasp':
        response = await api.grasp()
        break
      default:
        throw new Error(`未实现的 step: ${step.id}`)
    }

    record.responseBody = response
    record.status = 'success'
    record.endedAt = Date.now()

    await streamAssistantLines([
      `【返回成功】${step.toolLabel} 已完成。`,
      `【结果分析】当前步骤已结束，可以进入下一步。`,
      `【下一步】继续观察最新状态，等待下一次人工确认。`
    ])

    currentDebugIndex.value += 1

    if (currentDebugIndex.value >= ROBOT_SCRIPT.length) {
      sceneStatus.value = 'done'
      statusText.value = '任务完成'
      currentStep.value = '已完成'
      isBusy.value = false
      messages.value.push(createMsg('assistant', '全部动作已执行完成。本轮流程结束。'))
    } else {
      isBusy.value = false
      const nextStep = ROBOT_SCRIPT[currentDebugIndex.value]
      statusText.value = '等待人工确认下一条调用'
      currentStep.value = nextStep.toolLabel

      await streamAssistantLines(mockThinkingStream(nextStep))
    }
  } catch (error: any) {
    record.status = 'error'
    record.endedAt = Date.now()
    record.errorMessage = error?.message || '请求失败'
    record.responseBody = {
      error: error?.message || '请求失败',
      detail: error?.response?.data ?? null,
      status: error?.response?.status ?? null,
    }

    sceneStatus.value = 'error'
    isBusy.value = false
    statusText.value = '调用失败，请检查右侧响应信息'
    messages.value.push(createMsg('assistant', `步骤执行失败：${step.toolLabel}\n请在右侧查看请求与响应详情。`))
    scrollToBottom()
  }
}

async function runAllWithManualConfirmHint() {
  const record = nextPendingRecord.value
  if (!record) {
    messages.value.push(createMsg('assistant', '没有下一条待确认调用了。'))
    scrollToBottom()
    return
  }

  const step = ROBOT_SCRIPT[currentDebugIndex.value]
  await streamAssistantLines([
    `【当前待确认】${step.toolLabel}`,
    `【请求地址】${step.method} ${step.url}`,
    `【执行策略】请先在右侧确认，再发起真实调用。`
  ])
}

async function resetFlow() {
  messages.value = []
  debugQueue.value = []
  currentDebugIndex.value = 0
  isBusy.value = false
  sceneStatus.value = 'idle'
  currentStep.value = '等待开始'
  statusText.value = serverConnected.value ? '真实 server 已连接 · 待机' : '等待连接真实 server'

  try {
    if (serverConnected.value) {
      await api.resetSession()
    }
  } catch {
    // reset 失败不阻塞 UI
  }
}

onUnmounted(() => {
  if (waveTimer) window.clearInterval(waveTimer)
})
</script>