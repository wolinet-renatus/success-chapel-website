import React from 'react'

export const AdminLogo: React.FC = () => {
  return (
    <div className="scc-admin-logo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/church/scc-logo.png" alt="Success of Christ Church Logo" />
      <div className="scc-admin-logo__title">SUCCESS CHAPEL</div>
      <div className="scc-admin-logo__subtitle">Content Management System</div>
    </div>
  )
}

export default AdminLogo
