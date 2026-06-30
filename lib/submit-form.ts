export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/meewoggl'

/**
 * Submits a form's data to Formspree, which forwards each submission
 * to the configured destination email address (ian70119@yahoo.com).
 */
export async function submitToFormspree(form: HTMLFormElement, subject: string): Promise<void> {
  const formData = new FormData(form)
  formData.append('_subject', subject)

  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { errors?: { message: string }[] } | null
    const message = data?.errors?.map((e) => e.message).join(', ')
    throw new Error(message || 'Something went wrong. Please try again.')
  }
}
