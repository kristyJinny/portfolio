/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** public: 공개 / submit: 회사 제출용 / private: 개인 메모 포함 */
  readonly VITE_EDITION?: 'public' | 'submit' | 'private'
}
