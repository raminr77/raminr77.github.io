'use client';

import { sendGTMEvent } from '@next/third-parties/google';

import { Icons } from '@/shared/components';
import { GTM_EVENTS } from '@/shared/constants';
import { notify } from '@/shared/helpers';
import { generatePostUrl } from '@/shared/helpers/posts/utils';

const COPY_SUCCESS_MESSAGE = 'Share link copied to clipboard!';
const COPY_ERROR_MESSAGE = 'Failed to copy share link.';

// The Clipboard API only exists in secure contexts (https and localhost), which is
// everywhere this site is served. A rejected write (e.g. permission denied) surfaces
// to the user through the error toast in the click handler.
async function copyToClipboard(text: string): Promise<boolean> {
  if (!window.isSecureContext || !navigator.clipboard) return false;

  return navigator.clipboard.writeText(text).then(
    () => true,
    () => false
  );
}

interface PostShareProps {
  postId: number;
}

export function PostShare({ postId }: PostShareProps) {
  const handleCopyShareLink = async () => {
    const shareLink = `${window.location.origin}${generatePostUrl(postId)}`;
    sendGTMEvent(GTM_EVENTS.POST_CARD(`Shared: ${postId}`));

    const ok = await copyToClipboard(shareLink);
    if (ok) {
      notify.success({ message: COPY_SUCCESS_MESSAGE });
    } else {
      notify.error({ message: COPY_ERROR_MESSAGE });
    }
  };

  return (
    <button
      type="button"
      aria-label="Share post"
      onClick={() => {
        void handleCopyShareLink();
      }}
      title="Copy share link to clipboard"
      className="flex gap-1 items-center select-none hover:text-amber-500 duration-300"
    >
      <Icons name="share" />
      <p>Share</p>
    </button>
  );
}
