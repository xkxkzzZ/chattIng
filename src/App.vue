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
          <!-- 用户消息 -->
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
                  <p class="text-[13px] text-slate-700 leading-relaxed">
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
                      At your service. I will clear obstacles, grasp the target, and place it into the basket.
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
                    <!-- 阶段头 -->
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

                        <!-- 完成态：简略显示 -->
                        <p
                          v-if="stage.state === 'done'"
                          class="text-[11px] text-slate-500 mt-1 leading-relaxed"
                        >
                          {{ stage.summary }}
                        </p>

                        <!-- 运行态：展开详细 -->
                        <div v-else-if="stage.state === 'running'" class="mt-2">
                          <p class="text-[11px] text-slate-500 leading-relaxed mb-2">
                            {{ stage.summary }}
                          </p>

                          <div class="space-y-1.5">
                            <p
                              v-for="(line, lineIndex) in stage.lines"
                              :key="lineIndex"
                              class="text-[11.5px] leading-relaxed text-slate-700"
                            >
                              <span class="text-blue-500 mr-1">•</span>{{ line }}
                            </p>
                          </div>

                          <div class="flex items-center gap-1.5 mt-2">
                            <span class="w-1 h-1 rounded-full bg-blue-400 animate-bounce" style="animation-delay:0ms"></span>
                            <span class="w-1 h-1 rounded-full bg-blue-400 animate-bounce" style="animation-delay:150ms"></span>
                            <span class="w-1 h-1 rounded-full bg-blue-400 animate-bounce" style="animation-delay:300ms"></span>
                            <span class="text-[10px] text-blue-500 ml-1">处理中…</span>
                          </div>
                        </div>

                        <!-- 等待态 -->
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
                @click="startDemoFlow"
                :disabled="isBusy || flowStarted"
              >
                {{ flowStarted ? '执行中' : '开始' }}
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

const mockTask = { objectName: '红色苹果', targetName: '左侧篮子' }
const quickCmds = ['停止执行', '重新抓取', '返回原位', '查看状态']

let waveTimer = null
let runCancelled = false

const stageGroup = ref({
  id: 'stage-group-1',
  type: 'stage_group',
  time: '09:42',
  stages: [
    {
      id: 's1',
      title: 'Analyze instruction',
      doneLabel: '分析完成',
      waitingText: '等待开始分析任务…',
      summary: '解析用户目标，确认目标物体、放置区域及杂乱场景约束。',
      linesTemplate: [
        '接收到指令：抓取桌上的红色苹果并放入左侧篮子。',
        '提取目标物体：red apple。',
        '提取目标位置：left basket。',
        '任务策略：先识别场景，再按需清障，最后执行抓取与放置。'
      ],
      lines: [],
      state: 'waiting'
    },
    {
      id: 's2',
      title: 'Perceive cluttered scene',
      doneLabel: '识别完成',
      waitingText: '等待场景识别…',
      summary: '识别到苹果、篮子及两处遮挡物，当前不可直接抓取。',
      linesTemplate: [
        '正在分析桌面视角与深度信息…',
        '识别到目标：red apple。',
        '识别到放置区域：basket_left。',
        '检测到障碍物：snack box、plastic cup。',
        '抓取窗口被遮挡，当前 graspable = false。'
      ],
      lines: [],
      state: 'waiting'
    },
    {
      id: 's3',
      title: 'Clear first obstacle',
      doneLabel: '纸盒已移开',
      waitingText: '等待第一轮清障…',
      summary: '移动到纸盒上方并向右推开，主遮挡减弱。',
      linesTemplate: [
        '正在移动到纸盒上方观察位…',
        '局部检查结果：纸盒阻挡苹果主抓取通道。',
        '规划动作：push right。',
        '执行推障中…',
        '纸盒已向右移开 72 mm。'
      ],
      lines: [],
      state: 'waiting'
    },
    {
      id: 's4',
      title: 'Re-check graspability',
      doneLabel: '复查完成',
      waitingText: '等待复查抓取条件…',
      summary: '纸盒移除后仍存在塑料杯干扰，尚不满足稳定抓取条件。',
      linesTemplate: [
        '正在重新评估苹果抓取窗口…',
        '上方遮挡已明显减少。',
        '但接近路径仍被 plastic cup 干扰。',
        '当前判断：仍不建议直接抓取。'
      ],
      lines: [],
      state: 'waiting'
    },
    {
      id: 's5',
      title: 'Clear second obstacle',
      doneLabel: '塑料杯已移开',
      waitingText: '等待第二轮清障…',
      summary: '移动到塑料杯上方并拉离路径，抓取通道已打开。',
      linesTemplate: [
        '正在移动到塑料杯上方…',
        '确认杯体位于手部接近路径右前侧。',
        '规划动作：pull left-back。',
        '执行拉障中…',
        '塑料杯已移出抓取路径。'
      ],
      lines: [],
      state: 'waiting'
    },
    {
      id: 's6',
      title: 'Grasp target',
      doneLabel: '抓取完成',
      waitingText: '等待执行抓取…',
      summary: '苹果已被稳定抓取并成功抬升。',
      linesTemplate: [
        '第三次检查：目标已具备稳定抓取条件。',
        '正在移动到苹果抓取预备位…',
        '轨迹检查通过，无碰撞风险。',
        '执行柔性抓取中…',
        '苹果抓取成功。',
        '正在抬升并确认稳定性…',
        '未检测到滑移。'
      ],
      lines: [],
      state: 'waiting'
    },
    {
      id: 's7',
      title: 'Place object',
      doneLabel: '放置完成',
      waitingText: '等待放置目标…',
      summary: '目标已成功放入左侧篮子，任务完成。',
      linesTemplate: [
        '正在移动到左侧篮子上方…',
        '已到达放置位。',
        '执行释放动作中…',
        '苹果已成功放入左侧篮子。',
        '末端执行器已回到安全高度。'
      ],
      lines: [],
      state: 'waiting'
    }
  ]
})

const allStagesDone = computed(() =>
  stageGroup.value.stages.every((s) => s.state === 'done')
)

function scrollToBottom() {
  nextTick(() => {
    if (chatRef.value) chatRef.value.scrollTop = chatRef.value.scrollHeight
  })
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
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

async function streamAssistantText(text, speed = 26) {
  const msg = {
    id: `${Date.now()}-${Math.random()}`,
    type: 'message',
    role: 'assistant',
    text: '',
    streaming: true,
    time: '09:42'
  }
  pushMessage(msg)

  for (let i = 0; i < text.length; i++) {
    if (runCancelled) return
    msg.text += text[i]
    scrollToBottom()
    await sleep(speed)
  }

  msg.streaming = false
}

async function runStage(stage, stepLabel, statusLabel) {
  if (runCancelled) return

  currentStep.value = stepLabel
  statusText.value = statusLabel
  sceneStatus.value = 'running'

  stage.state = 'running'
  stage.lines = []
  scrollToBottom()

  for (const line of stage.linesTemplate) {
    if (runCancelled) return
    stage.lines.push('')
    const idx = stage.lines.length - 1

    for (let i = 0; i < line.length; i++) {
      if (runCancelled) return
      stage.lines[idx] += line[i]
      scrollToBottom()
      await sleep(14)
    }

    await sleep(260)
  }

  stage.state = 'done'
  scrollToBottom()
  await sleep(350)
}

async function startDemoFlow() {
  if (isBusy.value || flowStarted.value) return

  isBusy.value = true
  flowStarted.value = true
  runCancelled = false
  sceneStatus.value = 'running'
  statusText.value = '开始执行任务'
  currentStep.value = '接收语音指令'

  pushMessage(createVoiceMessage('帮我把桌上那个红色的苹果抓起来，放到左边的篮子里。'))

  await sleep(300)
  await streamAssistantText('收到。我将先分析杂乱场景中的目标和障碍物，再逐步清障并完成抓取放置。', 22)

  if (!messages.value.find((m) => m.type === 'stage_group')) {
    pushMessage(stageGroup.value)
  }

  const stages = stageGroup.value.stages
  await runStage(stages[0], '任务理解', '分析指令中')
  await runStage(stages[1], '场景识别', '识别杂乱场景中')
  await runStage(stages[2], '第一次清障', '移开纸盒中')
  await runStage(stages[3], '抓取复查', '重新评估抓取条件')
  await runStage(stages[4], '第二次清障', '移开塑料杯中')
  await runStage(stages[5], '执行抓取', '抓取苹果中')
  await runStage(stages[6], '执行放置', '放置目标中')

  if (!runCancelled) {
    sceneStatus.value = 'done'
    statusText.value = '任务已完成'
    currentStep.value = '完成'
    await streamAssistantText('任务完成。系统已在杂乱场景中依次完成识别、两轮清障、抓取和放置，红色苹果已稳定放入左侧篮子。', 22)
  }

  isBusy.value = false
}

function resetFlow() {
  runCancelled = true
  messages.value = []
  currentStep.value = '等待开始'
  sceneStatus.value = 'idle'
  statusText.value = '硬件已连接 · 待机'
  isBusy.value = false
  flowStarted.value = false
  stageGroup.value = {
    ...stageGroup.value,
    stages: stageGroup.value.stages.map((s) => ({
      ...s,
      state: 'waiting',
      lines: []
    }))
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
    startDemoFlow()
  }
}

onUnmounted(() => {
  runCancelled = true
  clearInterval(waveTimer)
})
</script>

<style scoped>
@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}
</style>