import { Link } from 'react-router-dom'

export function Legal({ kind }: { kind: 'privacy' | 'terms' }) {
  const isPrivacy = kind === 'privacy'
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold text-navy">{isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}</h1>
      <p className="mt-2 text-sm text-slate-500">Placeholder legal page — SkillNest will publish its final legal documents before launch. This summary describes the intended policy, not a binding legal document.</p>
      <div className="card mt-6 space-y-4 p-6 text-sm leading-relaxed text-slate-600 sm:p-8">
        {isPrivacy ? (
          <>
            <p><strong className="text-navy">What we collect.</strong> Account details (name, email, phone), seller verification information (university, department, student ID) and order history. Private student information is never shown publicly.</p>
            <p><strong className="text-navy">How we use it.</strong> To operate the marketplace, verify sellers, process orders, calculate the 10% commission, and handle withdrawals and disputes.</p>
            <p><strong className="text-navy">Payments.</strong> SkillNest never stores payment card details. Real payment processing is handled by licensed payment providers under their own policies.</p>
            <p><strong className="text-navy">Your control.</strong> You can update your profile, request a copy of your data, or ask for account deletion by contacting support.</p>
          </>
        ) : (
          <>
            <p><strong className="text-navy">The marketplace.</strong> SkillNest connects buyers and sellers. Sellers are responsible for delivering the services they list; buyers are responsible for providing clear requirements.</p>
            <p><strong className="text-navy">Commission.</strong> A 10% commission applies to successfully completed orders. Sellers receive 90% of the eligible order amount.</p>
            <p><strong className="text-navy">Orders and disputes.</strong> Orders follow the published status workflow. Disputes are reviewed by admins under the platform&apos;s cancellation and dispute policies.</p>
            <p><strong className="text-navy">Accounts.</strong> Admins may suspend accounts that violate platform policies, misrepresent their identity, or fail to deliver ordered work.</p>
          </>
        )}
        <p><Link to="/" className="font-bold text-brand hover:underline">← Back to SkillNest</Link></p>
      </div>
    </main>
  )
}
