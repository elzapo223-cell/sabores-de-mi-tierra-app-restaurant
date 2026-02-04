import { z } from 'zod'

export const auditLogSchema = z.object({
  id: z.string(),
  userId: z.string(),
  action: z.string(),
  details: z.string(),
  timestamp: z.string(),
})

const DEMO_AUDIT_LOGS_KEY = 'vinapp_demo_audit_logs'

export const auditService = {
  async log(action: string, details: string, userId = 'system') {
    const log = {
      id: `log-${Date.now()}`,
      userId,
      action,
      details,
      timestamp: new Date().toISOString(),
    }
    
    const logs = this.getLogs()
    localStorage.setItem(DEMO_AUDIT_LOGS_KEY, JSON.stringify([log, ...logs].slice(0, 500)))
    console.log(`[AUDIT] ${action}: ${details}`)
  },

  getLogs() {
    const stored = localStorage.getItem(DEMO_AUDIT_LOGS_KEY)
    return stored ? JSON.parse(stored) : []
  }
}
