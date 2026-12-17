/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APPWRITE_ENDPOINT: string;
  readonly VITE_APPWRITE_PROJECT_ID: string;
  readonly VITE_APPWRITE_DATABASE_ID: string;
  readonly VITE_APPWRITE_POEMS_COLLECTION_ID: string;
  readonly VITE_APPWRITE_USERS_COLLECTION_ID: string;
  readonly VITE_APPWRITE_LIKES_COLLECTION_ID: string;
  readonly VITE_APPWRITE_COMMENTS_COLLECTION_ID: string;
  readonly VITE_APPWRITE_FAVORITES_COLLECTION_ID: string;
  readonly VITE_APPWRITE_FRIENDSHIPS_COLLECTION_ID: string;
  readonly VITE_APPWRITE_MESSAGES_COLLECTION_ID: string;
  readonly VITE_APPWRITE_REPORTS_COLLECTION_ID: string;
  readonly VITE_APPWRITE_NOTIFICATIONS_COLLECTION_ID: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
