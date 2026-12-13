<script setup>
import { ref } from 'vue'

const props = defineProps({
  comment: { type: Object, required: true },
  replyTo: { type: String, default: '' },
})
const emit = defineEmits(['reply'])

const showReplies = ref(false)
const replying = ref(false)
const replyText = ref('')

function submitReply() {
  const text = replyText.value.trim()
  if (!text) return
  emit('reply', { to: props.comment.user, text })
  replyText.value = ''
  replying.value = false
}
</script>

<template>
  <li class="flex gap-2">
    <div class="h-8 w-8 shrink-0 rounded-full bg-gray-200" />
    <div class="min-w-0 flex-1">
      <p class="text-[11px] text-gray-500">
        {{ comment.user }}
        <span class="ml-1 rounded bg-gray-100 px-1 text-gray-400">UP主</span>
        · {{ comment.time }}
      </p>
      <p class="text-sm text-gray-700">{{ comment.text }}</p>

      <button class="mt-1 text-[11px] text-gray-400" @click="replying = !replying">
        回复
      </button>

      <div v-if="showReplies && comment.replies?.length" class="mt-2 space-y-2 border-l-2 border-gray-100 pl-2">
        <div v-for="(r, i) in comment.replies" :key="i" class="flex gap-2">
          <div class="h-7 w-7 shrink-0 rounded-full bg-gray-200" />
          <div>
            <p class="text-[11px] text-gray-500">{{ r.user }} · {{ r.time }}</p>
            <p class="text-[13px] text-gray-700">{{ r.text }}</p>
          </div>
        </div>
      </div>

      <div v-if="comment.replies?.length && !showReplies" class="mt-1">
        <button class="text-[11px] text-gray-400" @click="showReplies = true">
          查看 {{ comment.replies.length }} 条回复
        </button>
      </div>

      <div v-if="replying" class="mt-2 flex gap-2">
        <input
          v-model="replyText"
          class="flex-1 rounded-full border border-gray-200 px-3 py-1.5 text-[13px] outline-none focus:border-rose-400"
          :placeholder="'回复 ' + comment.user"
          @keyup.enter="submitReply"
        />
        <button
          class="rounded-full bg-rose-500 px-3 text-[13px] text-white"
          @click="submitReply"
        >
          发送
        </button>
      </div>
    </div>
  </li>
</template>
