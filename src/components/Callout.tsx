import { AlertCircle, Info, AlertTriangle, CheckCircle } from 'lucide-react'

type CalloutType = 'info' | 'warning' | 'error' | 'success'

interface CalloutProps {
  type?: CalloutType
  title?: string
  children: React.ReactNode
}

const icons = {
  info: <Info size={20} />,
  warning: <AlertTriangle size={20} />,
  error: <AlertCircle size={20} />,
  success: <CheckCircle size={20} />,
}

const styles = {
  info: 'bg-blue-50 border-blue-500 text-blue-900',
  warning: 'bg-yellow-50 border-yellow-500 text-yellow-900',
  error: 'bg-red-50 border-red-500 text-red-900',
  success: 'bg-green-50 border-green-500 text-green-900',
}

export function Callout({ type = 'info', title, children }: CalloutProps) {
  return (
    <div className={`p-4 rounded-lg border-l-4 mb-4 ${styles[type]}`}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">
          {icons[type]}
        </div>
        <div>
          {title && (
            <h5 className="font-semibold mb-1">{title}</h5>
          )}
          <div className="text-sm">{children}</div>
        </div>
      </div>
    </div>
  )
}
