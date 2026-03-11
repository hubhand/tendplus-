import { DetailSection } from "@/components/detail-section"
import { PreRegistrationForm } from "@/components/pre-registration-form"

export default function Page() {
  return (
    <main className="flex flex-col items-center min-h-screen w-full overflow-x-hidden" style={{ backgroundColor: "#0a0a0a" }}>
      {/* Section 1: Pre-registration form (image + form) - 맨 위 */}
      <PreRegistrationForm />

      {/* Section 2: Detail page content image - 아래 */}
      <DetailSection />
    </main>
  )
}
