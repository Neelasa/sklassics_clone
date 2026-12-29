const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

export const getWeb3FormsKey = () =>
  (import.meta.env.VITE_WEB3FORMS_KEY || '').trim()

export const isWeb3FormsConfigured = () => Boolean(getWeb3FormsKey())

/**
 * Submit a form through Web3Forms without exposing a fake success state.
 * Returns { success, message } so callers can render accessible feedback.
 */
export async function submitWeb3Form({
  subject,
  fromName = 'Sklassics Website',
  fields = {},
  replyTo,
  botcheck = false,
} = {}) {
  const accessKey = getWeb3FormsKey()

  if (!accessKey) {
    return {
      success: false,
      message:
        'Online form delivery is not configured yet. Please email info@sklassics.com or use WhatsApp instead.',
    }
  }

  const payload = {
    access_key: accessKey,
    subject: subject || 'New inquiry from the Sklassics website',
    from_name: fromName,
    botcheck,
    ...fields,
  }

  if (replyTo) payload.replyto = replyTo

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    })

    let data = {}
    try {
      data = await response.json()
    } catch {
      data = {}
    }

    if (!response.ok || !data.success) {
      return {
        success: false,
        message:
          data.message ||
          'We could not send your submission. Please try again or email info@sklassics.com.',
      }
    }

    return {
      success: true,
      message: data.message || 'Submission received successfully.',
    }
  } catch {
    return {
      success: false,
      message:
        'Network error while sending your submission. Please check your connection or email info@sklassics.com.',
    }
  }
}
