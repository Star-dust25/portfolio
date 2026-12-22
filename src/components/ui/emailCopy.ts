export function bindEmailCopy(scope: HTMLElement): (() => void) | undefined {
  const copy = scope.querySelector<HTMLButtonElement>('[data-copy]');
  const email = scope.querySelector<HTMLElement>('[data-email]');
  const feedback = scope.querySelector<HTMLElement>('[data-feedback]');
  if (!copy || !email || !feedback) return;

  const originalLabel = copy.textContent?.trim() ?? '';
  let timer: number | undefined;
  let attempt = 0;

  const resetLabel = (): void => {
    window.clearTimeout(timer);
    copy.textContent = originalLabel;
    feedback.textContent = '';
  };

  copy.addEventListener('click', async () => {
    const currentAttempt = ++attempt;
    resetLabel();
    let copied = false;

    try {
      await navigator.clipboard.writeText(email.textContent?.trim() ?? '');
      copied = true;
    } catch {
      if (currentAttempt !== attempt) return;

      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(email);
        selection.removeAllRanges();
        selection.addRange(range);

        try {
          // The legacy copy command is reserved for the selected-text fallback.
          const legacyClipboard: { execCommand(command: 'copy'): boolean } = document;
          copied = legacyClipboard.execCommand('copy');
        } catch {
          // Leave the address selected so it can be copied manually.
        }
      }
    }

    if (currentAttempt !== attempt) return;
    copy.textContent = (copied ? copy.dataset.copied : copy.dataset.manual) ?? originalLabel;
    feedback.textContent = (copied ? feedback.dataset.success : feedback.dataset.failure) ?? '';
    timer = window.setTimeout(resetLabel, 2000);
  });

  return () => {
    attempt++;
    resetLabel();
    const selection = window.getSelection();
    if (selection?.containsNode(email, true)) selection.removeAllRanges();
  };
}
