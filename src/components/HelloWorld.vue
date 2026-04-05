<template>
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="max-w-[1500px] mx-auto grid grid-cols-12 gap-6">
      <!-- 左侧聊天区 -->
      <div class="col-span-12 xl:col-span-8">
        <div class="bg-white rounded-[28px] shadow-xl border border-slate-200 overflow-hidden min-h-[860px] flex flex-col">
          <!-- 顶部 -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div>
              <h1 class="text-lg font-semibold text-slate-800">灵巧手控制助手</h1>
              <p class="text-sm text-slate-500 mt-1">{{ statusText }}</p>
            </div>

            <div class="flex items-center gap-2">
              <span
                class="text-xs px-3 py-1 rounded-full font-medium"
                :class="sceneStatusClass"
              >
                {{ sceneStatusLabel }}
              </span>
            </div>
          </div>

          <!-- 消息区 -->
          <div ref="chatRef" class="flex-1 overflow-y-auto px-5 py-5 bg-slate-50 space-y-4">
            <template v-for="msg in messages" :key="msg.id">
              <div
                class="flex"
                :class="msg.role === 'human' ? 'justify-end' : 'justify-start'"
              >
                <div
                  class="max-w-[80%] rounded-2xl px-4 py-3 shadow-sm"
                  :class="
                    msg.role === 'human'
                      ? 'bg-blue-500 text-white rounded-br-md'
                      : 'bg-white text-slate-700 border border-slate-100 rounded-tl-md'
                  "
                >
                  <p class="text-sm whitespace-pre-wrap leading-6">{{ msg.text }}</p>
                  <p
                    class="text-[11px] mt-2"
                    :class="msg.role === 'human' ? 'text-blue-100' : 'text-slate-400'"
                  >
                    {{ msg.time }}
                  </p>
                </div>
              </div>
            </template>
          </div>

          <!-- 底部 -->
          <div class="border-t border-slate-100 bg-white px-5 py-4">
            <div class="flex items-center gap-3">
              <input
                v-model="inputText"
                type="text"
                placeholder="输入指令，例如：把红色苹果放到左边篮子里"
                class="flex-1 h-11 rounded-2xl border border-slate-200 px-4 text-sm outline-none focus:border-blue-400"
              />

              <button
                class="h-11 px-4 rounded-2xl bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200"
                @click="resetFlow"
              >
                重置
              </button>

              <button
                class="h-11 px-5 rounded-2xl text-sm font-semibold"
                :class="isBusy ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'"
                :disabled="isBusy"
                @click="startRealFlow"
              >
                开始真机流程
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧调试面板 -->
      <div class="col-span-12 xl:col-span-4">
        <div class="bg-white rounded-[28px] shadow-xl border border-slate-200 min-h-[860px] flex flex-col overflow-hidden">
          <div class="px-5 py-4 border-b border-slate-100">
            <div class="flex items-center justify-between">
              <h2 class="text-base font-semibold text-slate-800">调试面板</h2>
              <span class="text-xs text-slate-400">请求 / 回复 / 手动确认</span>
            </div>
          </div>

          <div class="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            <div
              v-for="item in debugLogs"
              :key="item.id"
              class="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
            >
              <div class="px-4 py-3 border-b border-slate-100">
                <div class="flex items-start justify-between gap-3">
                  <div>
                    <p class="text-sm font-semibold text-slate-800">{{ item.title }}</p>
                    <p class="text-xs text-slate-500 mt-1">{{ item.path }}</p>
                  </div>
                  <span
                    class="text-[11px] px-2 py-1 rounded-full font-medium"
                    :class="statusPillClass(item.status)"
                  >
                    {{ statusTextMap[item.status] || item.status }}
                  </span>
                </div>
              </div>

              <div class="px-4 py-3 space-y-3">
                <div>
                  <p class="text-xs font-semibold text-slate-500 mb-1">请求体</p>
                  <pre class="text-xs bg-slate-900 text-slate-100 rounded-xl p-3 overflow-x-auto">{{ prettyJson(item.requestBody) }}</pre>
                </div>

                <div>
                  <p class="text-xs font-semibold text-slate-500 mb-1">回复体</p>
                  <pre class="text-xs bg-slate-900 text-emerald-200 rounded-xl p-3 overflow-x-auto">{{ prettyJson(item.responseBody) }}</pre>
                </div>

                <div
                  v-if="item.error"
                  class="text-xs text-rose-600 bg-rose-50 border border-rose-100 rounded-xl px-3 py-2"
                >
                  {{ item.error }}
                </div>

                <div
                  v-if="item.status === 'pending_confirm'"
                  class="flex gap-2"
                >
                  <button
                    class="h-9 px-4 rounded-xl bg-blue-500 text-white text-sm font-medium hover:bg-blue-600"
                    @click="confirmDebugItem(item.id)"
                  >
                    确认执行
                  </button>
                  <button
                    class="h-9 px-4 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium hover:bg-slate-200"
                    @click="skipDebugItem(item.id)"
                  >
                    跳过
                  </button>
                </div>
              </div>
            </div>

            <div v-if="debugLogs.length === 0" class="text-sm text-slate-400 text-center py-16">
              暂无调试记录
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
// import { createAppleBasketFlow } from '../flows/realMachineFlow'
import { robotApi } from '../api/robotActions'
import { createRealMachineFlow } from '../flows/realMachineFlow'


const chatRef = ref(null)
const messages = ref([])
const debugLogs = ref([])

const inputText = ref('帮我把桌上的红色苹果抓起来，放到左边的篮子里。')
const isBusy = ref(false)
const sceneStatus = ref('idle')
const statusText = ref('真机待连接 / 待执行')

let flowStopped = false

const statusTextMap = {
  pending_confirm: '待确认',
  running: '执行中',
  success: '成功',
  error: '失败',
  skipped: '已跳过'
}

const sceneStatusLabel = computed(() => {
  if (sceneStatus.value === 'idle') return '待机'
  if (sceneStatus.value === 'running') return '运行中'
  if (sceneStatus.value === 'done') return '已完成'
  if (sceneStatus.value === 'error') return '异常'
  return '未知'
})

const sceneStatusClass = computed(() => {
  if (sceneStatus.value === 'idle') return 'bg-slate-100 text-slate-600'
  if (sceneStatus.value === 'running') return 'bg-blue-50 text-blue-600'
  if (sceneStatus.value === 'done') return 'bg-emerald-50 text-emerald-600'
  if (sceneStatus.value === 'error') return 'bg-rose-50 text-rose-600'
  return 'bg-slate-100 text-slate-600'
})

function scrollToBottom() {
  nextTick(() => {
    if (chatRef.value) {
      chatRef.value.scrollTop = chatRef.value.scrollHeight
    }
  })
}

function nowTime() {
  const d = new Date()
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function pushMessage(role, text) {
  messages.value.push({
    id: `${Date.now()}-${Math.random()}`,
    role,
    text,
    time: nowTime()
  })
  scrollToBottom()
}

function prettyJson(v) {
  if (v === undefined) return 'undefined'
  if (v === null) return 'null'
  try {
    return JSON.stringify(v, null, 2)
  } catch {
    return String(v)
  }
}

function statusPillClass(status) {
  if (status === 'pending_confirm') return 'bg-amber-50 text-amber-600'
  if (status === 'running') return 'bg-blue-50 text-blue-600'
  if (status === 'success') return 'bg-emerald-50 text-emerald-600'
  if (status === 'error') return 'bg-rose-50 text-rose-600'
  if (status === 'skipped') return 'bg-slate-100 text-slate-600'
  return 'bg-slate-100 text-slate-600'
}

function createDeferred() {
  let resolve
  let reject
  const promise = new Promise((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, resolve, reject }
}

function addDebugLog(action) {
  const deferred = createDeferred()

  const log = {
    id: `${Date.now()}-${Math.random()}`,
    title: action.title,
    path: action.path,
    requestBody: action.payload ?? null,
    responseBody: null,
    error: '',
    status: 'pending_confirm',
    deferred,
    action
  }

  debugLogs.value.unshift(log)
  return log
}

function confirmDebugItem(logId) {
  const log = debugLogs.value.find((x) => x.id === logId)
  if (!log || log.status !== 'pending_confirm') return
  log.deferred.resolve(true)
}

function skipDebugItem(logId) {
  const log = debugLogs.value.find((x) => x.id === logId)
  if (!log || log.status !== 'pending_confirm') return
  log.status = 'skipped'
  log.deferred.resolve(false)
}

async function executeWithManualConfirm(action) {
  const log = addDebugLog(action)

  const shouldRun = await log.deferred.promise
  if (!shouldRun) {
    return { skipped: true }
  }

  log.status = 'running'

  try {
    const result = await action.executor()
    log.responseBody = result
    log.status = 'success'
    return result
  } catch (err) {
    log.error = err instanceof Error ? err.message : String(err)
    log.responseBody = {
      error: log.error
    }
    log.status = 'error'
    throw err
  }
}

async function startRealFlow() {
  if (isBusy.value) return

  flowStopped = false
  isBusy.value = true
  sceneStatus.value = 'running'
  statusText.value = '真机流程执行中'

  debugLogs.value = []
  messages.value = []

  pushMessage('human', inputText.value || '帮我把桌上的红色苹果抓起来，放到左边的篮子里。')
  pushMessage('assistant', '收到，已切换到真机测试模式。后续每一步动作发起前，都需要你在右侧调试面板手动确认。')

  // const flow = createAppleBasketFlow()
  const flow = createRealMachineFlow()

  try {
    for (const step of flow) {
      if (flowStopped) break

      pushMessage('assistant', step.assistantText)

      const result = await executeWithManualConfirm(step.action)

      if (result?.skipped) {
        pushMessage('assistant', `步骤「${step.title}」已跳过。`)
        continue
      }

      pushMessage('assistant', `步骤「${step.title}」执行完成。`)
    }

    if (!flowStopped) {
      sceneStatus.value = 'done'
      statusText.value = '真机流程已结束'
      pushMessage('assistant', '流程结束。你可以继续在右侧查看每条请求和返回结果。')
    }
  } catch (err) {
    sceneStatus.value = 'error'
    statusText.value = '执行异常'
    pushMessage(
      'assistant',
      `执行中断：${err instanceof Error ? err.message : String(err)}`
    )
  } finally {
    isBusy.value = false
  }
}

function resetFlow() {
  flowStopped = true
  isBusy.value = false
  sceneStatus.value = 'idle'
  statusText.value = '已重置，等待重新开始'
  messages.value = []
  debugLogs.value = []
}
</script>