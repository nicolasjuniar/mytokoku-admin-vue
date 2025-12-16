import { ref } from "vue"

const show = ref(false)
const message = ref("")
const type = ref("success")

export function useToast() {
  const open = (msg, t = "success") => {
    message.value = msg
    type.value = t
    show.value = true
    setTimeout(() => (show.value = false), 3000)
  }

  return { show, message, type, open }
}
