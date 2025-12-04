'use client'
import { useRef, useState } from 'react'
import { addGuestbookEntry } from '@/app/actions'
import { useFormStatus } from 'react-dom'
import { FiSend } from 'react-icons/fi'
import { useRouter } from 'next/navigation'

const MAX_MESSAGE_LENGTH = 500 // 최대 500자

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="self-end flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-lg hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 transition font-medium disabled:bg-slate-400 dark:disabled:bg-slate-600"
    >
      <FiSend /> {pending ? '등록 중...' : '등록하기'}
    </button>
  )
}

export default function GuestbookForm({
  userImage,
  userName,
}: {
  userImage: string
  userName: string
}) {
  const ref = useRef<HTMLFormElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const router = useRouter()
  const [charCount, setCharCount] = useState(0)
  const [lastSubmitTime, setLastSubmitTime] = useState(0)

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    // 최대 길이 초과 시 자르기
    if (value.length > MAX_MESSAGE_LENGTH) {
      e.target.value = value.substring(0, MAX_MESSAGE_LENGTH)
      setCharCount(MAX_MESSAGE_LENGTH)
    } else {
      setCharCount(value.length)
    }
  }

  const handleSubmit = async (formData: FormData) => {
    // 1. 시간 기반 Rate Limiting (최소 2초 간격)
    const now = Date.now()
    if (now - lastSubmitTime < 2000) {
      alert('너무 빨리 제출했습니다. 2초 후에 다시 시도해주세요.')
      return
    }
    setLastSubmitTime(now)

    // 2. 입력 값 검증
    const message = formData.get('message') as string
    if (!message || message.trim().length === 0) {
      alert('내용을 입력해주세요.')
      return
    }
    if (message.length > MAX_MESSAGE_LENGTH) {
      alert(`최대 ${MAX_MESSAGE_LENGTH}자까지만 입력 가능합니다.`)
      return
    }

    // 3. 제출
    await addGuestbookEntry(formData)
    ref.current?.reset()
    setCharCount(0)
    router.refresh()
  }

  return (
    <form ref={ref} action={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center gap-3 mb-2">
        <img
          src={userImage || ''}
          alt="user"
          className="w-10 h-10 rounded-full"
        />
        <span className="font-medium">{userName}님, 한마디 남겨주세요!</span>
      </div>
      <div>
        <textarea
          ref={textareaRef}
          name="message"
          placeholder="방명록을 작성해주세요..."
          maxLength={MAX_MESSAGE_LENGTH}
          onChange={handleTextareaChange}
          required
          className="w-full p-4 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-slate-400 dark:focus:ring-slate-500 outline-none resize-none h-32"
        />
        <div className="mt-2 flex justify-between items-center text-xs text-slate-600 dark:text-slate-400">
          <span>
            {charCount} / {MAX_MESSAGE_LENGTH}자
          </span>
          {charCount > 450 && (
            <span className="text-orange-500 font-medium">
              문자 수가 거의 다 찼습니다.
            </span>
          )}
        </div>
      </div>
      <SubmitButton />
    </form>
  )
}
