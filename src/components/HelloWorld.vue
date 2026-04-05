<template>
  <div class="min-h-screen bg-slate-100 flex items-center justify-center p-6">
    <div class="relative w-[390px] h-[844px] bg-white rounded-[44px] shadow-2xl shadow-slate-300/60 border border-slate-200/80 flex flex-col overflow-hidden">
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
          <!-- 普通消息 -->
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

          <!-- 阶段任务卡 -->
          <div v-else-if="item.type === 'stage_group'" class="flex gap-2">
            <div class="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mt-1 shadow-sm">
              <svg style="width:14px;height:14px" fill="none" stroke="white" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 1 1 3 0m-3 6a1.5 1.5 0 0 0 3 0m0 0V8m0 5.5v.5m0-6V8a1.5 1.5 0 0 1 3 0v6m0 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0 3 0V8a1.5 1.5 0 0 0-3 0v5.5"/>
              </svg>
            </div>

            <div class="flex-1 max-w-[82%]">
              <div class="bg-white border border-slate-100 rounded-2xl rounded-tl-md px-3.5 py-3 shadow-sm">
                <div class="flex items-center justify-between mb-2">
                  <div>
                    <p class="text-[13px] font-semibold text-slate-800">Analyze instruction</p>
                    <p class="text-[11px] text-slate-500 mt-0.5">
                      At your service. I am checking the current scene and handling the task step by step.
                    </p>
                  </div>
                  <span
                    class="text-[10px] px-2 py-0.5 rounded-full font-medium"
                    :class="allStagesDone ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'"
                  >
                    {{ allStagesDone ? '已完成' : '执行中' }}
                  </span>
                </div>

                <div class="space-y-2.5">
                  <div
                    v-for="stage in item.stages"
                    :key="stage.id"
                    class="rounded-2xl border transition-all duration-300"
                    :class="
                      stage.state === 'done'
                        ? 'border-slate-200 bg-slate-50/70'
                        : stage.state === 'running'
                          ? 'border-blue-200 bg-blue-50/70 shadow-sm'
                          : 'border-slate-200 bg-white'
                    "
                  >
                    <div class="px-3 py-2.5 flex items-start gap-2">
                      <div
                        class="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                        :class="
                          stage.state === 'done'
                            ? 'bg-emerald-100 text-emerald-600'
                            : stage.state === 'running'
                              ? 'bg-blue-100 text-blue-600'
                              : 'bg-slate-100 text-slate-400'
                        "
                      >
                        <svg
                          v-if="stage.state === 'done'"
                          style="width:12px;height:12px"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2.2"
                          viewBox="0 0 24 24"
                        >
                          <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                        </svg>

                        <svg
                          v-else-if="stage.state === 'running'"
                          class="animate-spin"
                          style="width:12px;height:12px"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle class="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" />
                          <path class="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"/>
                        </svg>

                        <span v-else class="w-2 h-2 rounded-full bg-current"></span>
                      </div>

                      <div class="flex-1 min-w-0">
                        <div class="flex items-center justify-between gap-2">
                          <p class="text-[13px] font-semibold text-slate-800">{{ stage.title }}</p>
                          <span
                            class="text-[10px] font-medium shrink-0"
                            :class="
                              stage.state === 'done'
                                ? 'text-emerald-600'
                                : stage.state === 'running'
                                  ? 'text-blue-600'
                                  : 'text-slate-400'
                            "
                          >
                            {{
                              stage.state === 'done'
                                ? stage.doneLabel
                                : stage.state === 'running'
                                  ? '进行中'
                                  : '等待中'
                            }}
                          </span>
                        </div>

                        <p
                          v-if="stage.state === 'done'"
                          class="text-[11px] text-slate-500 mt-1 leading-relaxed"
                        >
                          {{ stage.summary }}
                        </p>

                        <div v-else-if="stage.state === 'running'" class="mt-2">
  <p class="text-[11px] text-slate-500 leading-relaxed mb-2">
    {{ stage.summary }}
  </p>

  <div class="space-y-1.5">
    <p
      v-for="(line, lineIndex) in stage.lines"
      :key="`prep-${lineIndex}`"
      class="text-[11.5px] leading-relaxed text-slate-700"
    >
      <span class="text-blue-500 mr-1">•</span>{{ line }}
    </p>

    <p
      v-for="(line, lineIndex) in stage.detailLines"
      :key="`detail-${lineIndex}`"
      class="text-[11.5px] leading-relaxed text-slate-700"
    >
      <span class="text-emerald-500 mr-1">•</span>{{ line }}
    </p>
  </div>

  <div class="flex items-center gap-1.5 mt-2">
    <span class="w-1 h-1 rounded-full bg-blue-400 animate-bounce" style="animation-delay:0ms"></span>
    <span class="w-1 h-1 rounded-full bg-blue-400 animate-bounce" style="animation-delay:150ms"></span>
    <span class="w-1 h-1 rounded-full bg-blue-400 animate-bounce" style="animation-delay:300ms"></span>
    <span class="text-[10px] text-blue-500 ml-1">处理中…</span>
  </div>
</div>

<div v-else-if="stage.state === 'done'" class="mt-1">
  <p class="text-[11px] text-slate-500 leading-relaxed">
    {{ stage.summary }}
  </p>

  <div v-if="stage.detailLines?.length" class="space-y-1.5 mt-2">
    <p
      v-for="(line, lineIndex) in stage.detailLines"
      :key="`done-detail-${lineIndex}`"
      class="text-[11.5px] leading-relaxed text-slate-700"
    >
      <span class="text-emerald-500 mr-1">•</span>{{ line }}
    </p>
  </div>
</div>

                        <p
                          v-else
                          class="text-[11px] text-slate-400 mt-1 leading-relaxed"
                        >
                          {{ stage.waitingText }}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p class="text-[10px] text-slate-400 pl-1 mt-1">{{ item.time }}</p>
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
            <span class="text-[10px] text-slate-400">{{ realTask.objectName }}</span>
            <svg style="width:10px;height:10px" class="text-slate-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
            </svg>
            <span class="text-[10px] text-slate-500 font-medium">{{ realTask.targetName }}</span>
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
                :class="isBusy || flowStarted ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'"
                @click="startRealFlow"
                :disabled="isBusy || flowStarted"
              >
                {{ flowStarted ? '已启动' : '开始' }}
              </button>

              <button
                class="h-8 px-3 rounded-xl text-[12px] font-semibold transition-colors"
                :class="canConfirmNextStep ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-slate-100 text-slate-400 cursor-not-allowed'"
                @click="confirmNextStep"
                :disabled="!canConfirmNextStep"
              >
                确认下一步
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
import { nextTick, ref, computed, onUnmounted } from 'vue'

const API_BASE = 'http://192.168.1.87:8080'

const chatRef = ref(null)
const messages = ref([])
const currentStep = ref('等待开始')
const sceneStatus = ref('idle')
const statusText = ref('硬件已连接 · 待机')
const isBusy = ref(false)
const inputText = ref('')
const isListening = ref(false)
const flowStarted = ref(false)

const phoneTime = ref('09:41')
const voiceBars = [6, 11, 18, 10, 22, 15, 8, 20, 13, 17, 10, 6, 14, 22, 12, 9, 17, 11, 20, 14, 8, 16]
const liveWave = ref(Array(36).fill(4))

const realTask = { objectName: 'cube', targetName: 'starfruit' }
const quickCmds = ['停止执行', '重新抓取', '返回原位', '查看状态']

let waveTimer = null
let runCancelled = false

const pendingStepIndex = ref(-1)
const awaitingConfirm = ref(false)
const assistantMsgId = ref(null)

const allStageTemplates = [
  {
    id: 's1',
    title: 'Create session',
    doneLabel: '会话已创建',
    waitingText: '等待创建真机会话…',
    summary: '创建实机会话，写入目标 cube 和 clutter_count=4。',
    detailLines: [],
    linesTemplate: [
      '已切换为真机场景。',
      '目标物设置为 cube。',
      '杂乱物数量设置为 4。',
      '出于安全考虑，创建 session 前需要人工确认。'
    ],
    lines: [],
    state: 'waiting'
  },
  {
    id: 's2',
    title: 'Init arm',
    doneLabel: '机械臂已初始化',
    waitingText: '等待初始化机械臂…',
    summary: '执行 initarm，建立安全初始位。',
    detailLines: [],
    linesTemplate: [
      'session 已建立。',
      '准备执行 initarm。',
      '当前先让机械臂回到安全初始状态。',
      '执行前等待人工确认。'
    ],
    lines: [],
    state: 'waiting'
  },
  {
    id: 's3',
    title: 'Init hand',
    doneLabel: '灵巧手已初始化',
    waitingText: '等待初始化灵巧手…',
    summary: '执行 inithand，准备后续接近动作。',
    detailLines: [],
    linesTemplate: [
      '机械臂状态正常。',
      '准备执行 inithand。',
      '先统一手部姿态，再进入接近阶段。',
      '执行前等待人工确认。'
    ],
    lines: [],
    state: 'waiting'
  },
  {
    id: 's4',
    title: 'Move to starfruit',
    doneLabel: '已到达 starfruit',
    waitingText: '等待移动到 starfruit…',
    summary: '执行 move_to(starfruit)，移动到目标附近工作位。',
    detailLines: [],
    linesTemplate: [
      '当前目标位置为 starfruit。',
      '准备执行 move_to(starfruit)。',
      '移动到位后再进入接触阶段。',
      '执行前等待人工确认。'
    ],
    lines: [],
    state: 'waiting'
  },
  {
    id: 's5',
    title: 'Lower',
    doneLabel: '已下探',
    waitingText: '等待 lower…',
    summary: '执行 lower，进入接触准备位。',
    detailLines: [],
    linesTemplate: [
      '已到达 starfruit 附近工作位。',
      '准备执行 lower。',
      '下探动作直接影响实机接触安全。',
      '执行前等待人工确认。'
    ],
    lines: [],
    state: 'waiting'
  },
  {
    id: 's6',
    title: 'Push center 0.1m',
    doneLabel: '已推送',
    waitingText: '等待 push…',
    summary: '执行 push(dist_m=0.1, side=center)。',
    detailLines: [],
    linesTemplate: [
      '准备沿 center 方向推送。',
      '推送距离设定为 0.1m。',
      '本次采用同步动作接口执行。',
      '执行前等待人工确认。'
    ],
    lines: [],
    state: 'waiting'
  },
  {
    id: 's7',
    title: 'Lift',
    doneLabel: '已抬升',
    waitingText: '等待第一次 lift…',
    summary: '执行第一次 lift，退出接触区。',
    detailLines: [],
    linesTemplate: [
      '推送动作完成。',
      '准备执行第一次 lift。',
      '先回到安全高度，再切入抓取阶段。',
      '执行前等待人工确认。'
    ],
    lines: [],
    state: 'waiting'
  },
  {
    id: 's8',
    title: 'Re-init hand',
    doneLabel: '手部已复位',
    waitingText: '等待第二次 inithand…',
    summary: '执行第二次 inithand，准备抓取。',
    detailLines: [],
    linesTemplate: [
      '即将从推送阶段切换到抓取阶段。',
      '准备再次执行 inithand。',
      '这样可统一抓取前手部状态。',
      '执行前等待人工确认。'
    ],
    lines: [],
    state: 'waiting'
  },
  {
    id: 's9',
    title: 'Grasp',
    doneLabel: '已抓取',
    waitingText: '等待 grasp…',
    summary: '执行 grasp，完成目标抓取。',
    detailLines: [],
    linesTemplate: [
      '抓取前置条件已满足。',
      '准备执行 grasp。',
      '当前保持单步确认机制。',
      '执行前等待人工确认。'
    ],
    lines: [],
    state: 'waiting'
  },
  {
    id: 's10',
    title: 'Lift after grasp',
    doneLabel: '任务完成',
    waitingText: '等待最终 lift…',
    summary: '执行最终 lift，抓取后抬升到安全位。',
    detailLines: [],
    linesTemplate: [
      '抓取动作已完成。',
      '准备执行最终 lift。',
      '抬升到安全位后结束本轮实机流程。',
      '执行前等待人工确认。'
    ],
    lines: [],
    state: 'waiting'
  }
]

const realFlow = [
  {
    stageId: 's1',
    stepLabel: '创建会话',
    statusLabel: '等待确认 create session',
    request: () => apiPost('/session/start', {
      clutter_count: 4,
      target_name: 'cube'
    })
  },
  {
    stageId: 's2',
    stepLabel: '初始化机械臂',
    statusLabel: '等待确认 initarm',
    request: () => apiPost('/actions/initarm')
  },
  {
    stageId: 's3',
    stepLabel: '初始化灵巧手',
    statusLabel: '等待确认 inithand',
    request: () => apiPost('/actions/inithand')
  },
  {
    stageId: 's4',
    stepLabel: '移动到 starfruit',
    statusLabel: '等待确认 move_to(starfruit)',
    request: () => apiPost('/actions/move_to', { name: 'starfruit' })
  },
  {
    stageId: 's5',
    stepLabel: '下探',
    statusLabel: '等待确认 lower',
    request: () => apiPost('/actions/lower')
  },
  {
    stageId: 's6',
    stepLabel: '中心推送',
    statusLabel: '等待确认 push(0.1, center)',
    request: () => apiPost('/actions/push', { dist_m: 0.1, side: 'center' })
  },
  {
    stageId: 's7',
    stepLabel: '第一次抬升',
    statusLabel: '等待确认 lift',
    request: () => apiPost('/actions/lift')
  },
  {
    stageId: 's8',
    stepLabel: '手部复位',
    statusLabel: '等待确认 inithand',
    request: () => apiPost('/actions/inithand')
  },
  {
    stageId: 's9',
    stepLabel: '执行抓取',
    statusLabel: '等待确认 grasp',
    request: () => apiPost('/actions/grasp')
  },
  {
    stageId: 's10',
    stepLabel: '最终抬升',
    statusLabel: '等待确认 final lift',
    request: () => apiPost('/actions/lift')
  }
]

const stageGroup = ref({
  id: 'stage-group-1',
  type: 'stage_group',
  time: '09:42',
  stages: []
})

const allStagesDone = computed(() =>
  stageGroup.value.stages.length > 0 &&
  stageGroup.value.stages.every((s) => s.state === 'done')
)

const canConfirmNextStep = computed(() =>
  flowStarted.value &&
  !isBusy.value &&
  awaitingConfirm.value &&
  pendingStepIndex.value >= 0 &&
  pendingStepIndex.value < realFlow.length
)

function scrollToBottom() {
  nextTick(() => {
    if (chatRef.value) chatRef.value.scrollTop = chatRef.value.scrollHeight
  })
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function randomDelay(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function pushMessage(item) {
  messages.value.push(item)
  scrollToBottom()
}

function createVoiceMessage(text, duration = '0:04') {
  return {
    id: `${Date.now()}-${Math.random()}`,
    type: 'message',
    role: 'human',
    voiceStyle: true,
    duration,
    text,
    time: '09:42'
  }
}

function createAssistantMessage() {
  const msg = {
    id: `assistant-main-${Date.now()}`,
    type: 'message',
    role: 'assistant',
    text: '',
    streaming: false,
    time: '09:42'
  }
  assistantMsgId.value = msg.id
  pushMessage(msg)
  return msg
}

function getAssistantMessage() {
  return messages.value.find(
    (m) => m.type === 'message' && m.role === 'assistant' && m.id === assistantMsgId.value
  )
}

async function streamSingleAssistantMessage(text, { append = false, startDelay = 150 } = {}) {
  const msg = getAssistantMessage() || createAssistantMessage()

  if (!append) msg.text = ''
  if (append && msg.text) msg.text += '\n'

  msg.streaming = true
  scrollToBottom()

  if (startDelay) await sleep(startDelay)

  for (let i = 0; i < text.length; i++) {
    if (runCancelled) {
      msg.streaming = false
      return
    }
    msg.text += text[i]
    scrollToBottom()

    const ch = text[i]
    if ('，。；：！」'.includes(ch)) {
      await sleep(randomDelay(140, 260))
    } else if (ch === ' ' || ch === '\n') {
      await sleep(randomDelay(35, 80))
    } else {
      await sleep(randomDelay(18, 36))
    }
  }

  msg.streaming = false
}

function cloneStage(stage) {
  return {
    ...stage,
    lines: [],
    detailLines: [],
    state: 'waiting'
  }
}

function ensureStageVisible(stageId) {
  const exists = stageGroup.value.stages.find((s) => s.id === stageId)
  if (exists) return exists

  const template = allStageTemplates.find((s) => s.id === stageId)
  if (!template) return null

  const newStage = cloneStage(template)
  stageGroup.value.stages.push(newStage)
  scrollToBottom()
  return newStage
}

async function streamStagePreparation(stageId) {
  const stage = ensureStageVisible(stageId)
  if (!stage) return

  stage.state = 'running'
  stage.lines = []
  scrollToBottom()

  await sleep(randomDelay(180, 320))

  for (const line of stage.linesTemplate) {
    if (runCancelled) return

    stage.lines.push('')
    const idx = stage.lines.length - 1

    for (let i = 0; i < line.length; i++) {
      if (runCancelled) return
      stage.lines[idx] += line[i]
      scrollToBottom()
      await sleep(randomDelay(10, 24))
    }

    await sleep(randomDelay(100, 220))
  }
}

async function appendStageDetail(stageId, text) {
  const stage = ensureStageVisible(stageId)
  if (!stage) return

  if (!stage.detailLines) stage.detailLines = []
  stage.detailLines.push('')
  const idx = stage.detailLines.length - 1

  for (let i = 0; i < text.length; i++) {
    if (runCancelled) return
    stage.detailLines[idx] += text[i]
    scrollToBottom()
    await sleep(randomDelay(8, 18))
  }
}

function markStageDone(stageId, summaryText) {
  const stage = stageGroup.value.stages.find((s) => s.id === stageId)
  if (!stage) return
  stage.state = 'done'
  if (summaryText) stage.summary = summaryText
  scrollToBottom()
}

function markStageError(stageId, errorText) {
  const stage = stageGroup.value.stages.find((s) => s.id === stageId)
  if (!stage) return
  stage.state = 'done'
  stage.doneLabel = '执行失败'
  stage.summary = errorText
  scrollToBottom()
}

async function apiPost(path, body) {
  const resp = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  })

  const data = await resp.json().catch(() => ({}))

  if (!resp.ok || data?.ok === false) {
    const msg =
      data?.detail?.[0]?.msg ||
      data?.last_status ||
      data?.last_error ||
      `HTTP ${resp.status}`
    throw new Error(msg)
  }

  return data
}

async function prepareCurrentStep() {
  const flow = realFlow[pendingStepIndex.value]
  if (!flow) return

  currentStep.value = flow.stepLabel
  statusText.value = flow.statusLabel
  sceneStatus.value = 'running'

  await streamStagePreparation(flow.stageId)
  await appendStageDetail(flow.stageId, `等待人工确认：${flow.statusLabel}`)

  awaitingConfirm.value = true
  statusText.value = `${flow.statusLabel} · 请点击“确认下一步”`
}

async function runCurrentStep() {
  const flow = realFlow[pendingStepIndex.value]
  if (!flow) return

  isBusy.value = true
  awaitingConfirm.value = false
  statusText.value = `${flow.stepLabel}执行中`

  try {
    await appendStageDetail(flow.stageId, `已人工确认，开始调用接口。`)

    const result = await flow.request()

    if (result?.action) {
      await appendStageDetail(flow.stageId, `动作返回：${result.action}`)
    }

    if (result?.last_status) {
      await appendStageDetail(flow.stageId, `状态返回：${result.last_status}`)
    } else {
      await appendStageDetail(flow.stageId, `接口调用成功。`)
    }

    markStageDone(flow.stageId, result?.last_status || allStageTemplates.find(s => s.id === flow.stageId)?.summary)

    pendingStepIndex.value += 1

    if (pendingStepIndex.value >= realFlow.length) {
      sceneStatus.value = 'done'
      currentStep.value = '完成'
      statusText.value = '任务已完成'

      try {
        await apiPost('/session/save')
        await apiPost('/session/done')
      } catch (e) {
        console.warn('session save/done failed:', e)
      }

      isBusy.value = false
      return
    }

    isBusy.value = false
    await prepareCurrentStep()
  } catch (err) {
    sceneStatus.value = 'error'
    statusText.value = '接口执行失败'
    await appendStageDetail(flow.stageId, `调用失败：${err.message}`)
    markStageError(flow.stageId, `调用失败：${err.message}`)
    isBusy.value = false
  }
}

async function startRealFlow() {
  if (isBusy.value || flowStarted.value) return

  isBusy.value = true
  flowStarted.value = true
  runCancelled = false
  sceneStatus.value = 'running'
  statusText.value = '开始真机流程'
  currentStep.value = '接收语音指令'

  pushMessage(createVoiceMessage('把原来的 mock 场景改为真机场景，目标是 cube，按真机流程执行。'))

  await streamSingleAssistantMessage(
    '收到。已切换为真机场景。我会保留原有聊天框样式和机器输出格式，并继续在单条对话中分阶段流式展示。后续不再额外发送新的助手气泡，所有执行思考、确认状态和接口结果都会融入下面对应阶段中。出于实机安全考虑，每次下发动作前都需要手动确认。'
  )

  if (!messages.value.find((m) => m.type === 'stage_group')) {
    pushMessage(stageGroup.value)
  }

  pendingStepIndex.value = 0
  isBusy.value = false
  await prepareCurrentStep()
}

async function confirmNextStep() {
  if (!canConfirmNextStep.value) return
  await runCurrentStep()
}

async function resetFlow() {
  runCancelled = true

  try {
    await apiPost('/session/reset')
  } catch (e) {
    console.warn('session reset failed:', e)
  }

  messages.value = []
  currentStep.value = '等待开始'
  sceneStatus.value = 'idle'
  statusText.value = '硬件已连接 · 待机'
  isBusy.value = false
  flowStarted.value = false
  awaitingConfirm.value = false
  pendingStepIndex.value = -1
  assistantMsgId.value = null

  stageGroup.value = {
    id: 'stage-group-1',
    type: 'stage_group',
    time: '09:42',
    stages: []
  }
}

function startListening() {
  isListening.value = true
  clearInterval(waveTimer)
  waveTimer = setInterval(() => {
    liveWave.value = liveWave.value.map(() =>
      Math.random() < 0.3 ? Math.random() * 6 + 2 : Math.random() * 22 + 4
    )
  }, 80)
}

function stopListening() {
  isListening.value = false
  clearInterval(waveTimer)
  liveWave.value = Array(36).fill(4)

  if (!flowStarted.value && !isBusy.value) {
    startRealFlow()
  }
}

onUnmounted(() => {
  runCancelled = true
  clearInterval(waveTimer)
})
</script>