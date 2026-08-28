export const CONTACT_EMAIL = 'ian70119@yahoo.com'

/**
 * FormSubmit AJAX endpoint addressed directly to the destination inbox.
 * Every submission is delivered to ian70119@yahoo.com. The first submission
 * triggers a one-time confirmation email that the recipient must approve.
 */
export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`

/**
 * Submits a form's data to FormSubmit, which forwards each submission
 * to the configured destination email address (ian70119@yahoo.com).
 */
export async function submitToFormspree(form: HTMLFormElement, subject: string): Promise<void> {
  const formData = new FormData(form)
  formData.append('_subject', subject)
  formData.append('_template', 'table')
  formData.append('_captcha', 'false')

  const response = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    body: formData,
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { message?: string } | null
    throw new Error(data?.message || 'Something went wrong. Please try again.')
  }
}
