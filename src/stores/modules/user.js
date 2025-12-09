import { defineStore } from 'pinia'
import { ref } from 'vue'
export const useUserStore = defineStore(
  'user',
  () => {
    const token = ref(null)
    const getToken = () => {
      return token
    }
    const setToken = (value) => {
      token.value = value
    }
    return {
      token,
      getToken,
      setToken
    }
  },
  { persist: true }
)
