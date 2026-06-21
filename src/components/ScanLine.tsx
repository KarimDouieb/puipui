export function ScanLine() {
  return (
    <div
      className="absolute left-0 right-0 h-[3px] pointer-events-none z-10"
      style={{
        background: 'linear-gradient(90deg, transparent, rgba(123,227,164,.9) 20%, #7BE3A4 50%, rgba(123,227,164,.9) 80%, transparent)',
        boxShadow: '0 0 12px 4px rgba(123,227,164,.5)',
        animation: 'scan-line 1.8s ease-in-out infinite alternate',
      }}
    />
  )
}
